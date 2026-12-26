# 源码核查与实测发现清单（论文修订依据）

生成时间：2026-10（实测环境：Chrome 154 headless / 本地静态服务器 http://127.0.0.1:8848）

## 一、数据模型事实（web/AnimalTaxonomy.js）

| 项 | 实测值 |
|---|---|
| 类群数 | 7 |
| 目数 | 31 |
| 物种数 | 158 |
| 唯一目标识符 | 64（各目分散在不同类群下） |
| 物种字段 | name, en, img, habits, distribution, habitat, status, population, level（9 个） |

各类群实测：

| 现标识符 | 中文名 | 目数 | 物种数 | 目 id 列表 |
|---|---|---|---|---|
| all | 兽类 | 7 | 58 | primates, carnivora, artiodactyla, perissodactyla, cetacea, rodentia, pholidota |
| uiux | 鸟类 | 8 | 55 | ciconiiformes, gruiformes, falconiformes, galliformes, anseriformes, strigiformes, coraciiformes, pelecaniformes |
| brand | 爬行类 | 2 | 8 | crocodylia, testudines |
| illustration | 两栖类 | 3 | 12 | urodela, anura, apoda |
| web | 鱼类 | 6 | 14 | acipenseriformes, cypriniformes, anguilliformes, salmoniformes, perciformes, siluriformes |
| motion | 昆虫类 | 3 | 9 | lepidoptera, coleoptera, odonata |
| '3d' | 其他 | 2 | 2 | decapoda, araneae |

**问题**：7 个类群标识符全部是模板残留（`uiux`=鸟类、`brand`=爬行类、`web`=鱼类、`motion`=昆虫类、`illustration`=两栖类、`'3d'`=其他、`all`=兽类）。
另：`filterDesigners()` 函数名同样残留（实为"类群筛选"），`currentCategory` 与 `all` 语义冲突（"all"实为兽类，并非全部）。

## 二、实测发现的真实缺陷

### 缺陷 1：图片降级占位图路径错误（功能 bug）
- `Main.js` 第 56 行：`onerror="this.src='Img/1.jpg'"`
- `Main.js` 第 114 行：`this.src = 'Img/1.jpg'`
- 实际文件位于 `web/res/Img/1.jpg`。Main.html 在 `web/` 根目录，故正确相对路径为 `res/Img/1.jpg`。
- 实测：`cardOnerrorAttr = "this.src='Img/1.jpg'"`，即占位图本身也会 404，降级机制实际失效。
- 论文 4.5 节与 6.2 节均声称"图片加载失败的降级处理正确生效"，**与实测不符**。

### 缺陷 2：首屏统计数字与数据集矛盾（内容 bug）
- `Main.html` 第 103-112 行显示：`8+ 类别`、`980+ 种类`、`98% 客户好评`
- 实际数据：7 个类群、158 种。且"客户好评"与公益科普平台定位不符。
- 论文摘要与结论均声明"158 种"，与页面自述"980+"直接冲突。

### 缺陷 3：模板残留未清理
- `Main.html` 第 359 行版权：`© 2025 DesignBridge`（平台名为 WildBridge）
- 第 136、140、150 行："分享观察成果、建立个人 IP、对接保护项目邀约""平台担保，按阶段结算合作款项"
- 第 143、157 行按钮："申请成为创作者 / 研究员""发布项目需求"
- 第 233-239 行：类群按钮 onclick 仍传入 `uiux / brand / illustration / web / motion / 3d`
- 第 341-347 行页脚栏目："Animal Diversity Web / Browse Animalia / About Animal Names"（英文模板栏目）
- `Main.css` 第 917 行注释：`About Birds Section（`；第 920 行注释"★ 纯白背景，黑白配色"但取值为 `#8B9E8F`（灰绿色），注释与取值不符。
- `Main.html` 第 96 行 `scrollToSection('for-designers')` 与导航 `href="#pricing"` 指向的区块语义与命名不匹配。

### 缺陷 4：`loading="lazy"` 使用不当
- `Main.html` 中 32 张 Hero 轮播图全部加 `loading="lazy"`，而它们是首屏可见图（`.hero` 为 `min-height:100vh`），懒加载对首屏图无收益，反而推迟解码。
- 动态渲染的 58 张卡片图也带 `loading="lazy"`（实测 `img[loading="lazy"]` = 90，总 img = 92）。

### 缺陷 5：图片体积失控（性能主因）
- `web/res` 共 172 个图片文件，**合计 183 MB**。
- 最大单文件：`11.jpg` 40.7 MB、`10.jpg` 26.7 MB、`镇海棘螈.jpg` 25.2 MB、`1.jpg` 10.0 MB。
- 实测首屏总传输量：375px 视口 36.8 MB；1440/1920px 视口 **117.6 MB**。
- 结论：`loading="lazy"` 只推迟请求，不减小体积；183 MB 的素材总量是该平台性能的根本瓶颈。

### 缺陷 6：断点策略导致卡片尺寸反常（响应式问题）
实测 `#wildlife-grid` 计算列宽：

| 视口宽度 | 列数 | 单卡宽度 |
|---|---|---|
| 375px | 2 | 127.5px |
| 768px | 2 | 324px |
| 1024px | 4 | 214px |
| 1440px | 4 | 258px |
| 1920px | 4 | 258px（受 max-width:72rem 限制） |

768→1024px 时列数由 2 直接跳到 4，单卡宽度反而从 324px 缩到 214px；768–1023px 区间缺少 3 列过渡。

### 缺陷 7：动画时长超出论文自述区间
`Main.css` 实测 transition/animation 时长分布：
`0.2s×2, 0.25s×1, 0.3s×19, 0.35s×8, 0.4s×2, 0.5s×2, 0.55s×1, 0.7s×2, 40s×2`

论文 3.4 节声明"所有过渡动画时长控制在 0.3s 至 0.7s 之间"，但实测存在 0.2s（`.wildlife-order-tag`、`.wildlife-filter-tag`）与 0.25s（`.detail-panel-close`），另有 40s 轮播（属持续动画，不应计入微交互区间）。表述与实现不一致。

### 缺陷 8：CSS 存在重复与死代码
- `.cta` 相关规则定义了两次（第 1104–1199 行整段被注释，第 1200–1325 行重新定义）。
- 注释占 5057 字符（约 14%）。
- `--ease-out-expo` 与 `--ease-smooth` 取值完全相同（`cubic-bezier(0.4, 0, 0.2, 1)`）。
- `:root` 实际变量 **17 个**；论文 5.5 节称"30 余个"，与实现不符。
- `@media (max-width: 768px)` 与 `@media (min-width: 768px)` 在 768px 处重叠，边界行为依赖书写顺序。

### 缺陷 9：无障碍与语义
- `Main.html` 仅 5 处 `aria-*`；`.register-input` 等表单控件缺少 `aria-invalid` / `aria-describedby` 关联错误提示。
- 轮播图 `alt="作品"`（模板文案，应为物种名或装饰性空 alt）。
- 无 `prefers-reduced-motion` 的 JS 侧配合（CSS 侧已有）。
- `Main.css` 第 1650 行 `prefers-reduced-motion` 对所有元素强制 `transition-duration:0s !important`，同时也会杀掉 `.reveal` 的过渡，与同块内 `.reveal{opacity:1}` 规则目的重复。

## 三、功能验证实测结果（全部通过）

| 项目 | 实测 |
|---|---|
| 初始卡片数（兽类） | 58 ✓ |
| 类群切换 鸟类/爬行类/两栖类/鱼类/昆虫类/其他 | 55 / 8 / 12 / 14 / 9 / 2 ✓ 全部与数据一致 |
| 目级筛选 鹤形目 | 8 ✓ |
| 目级"全部"复位 | 55 ✓ |
| 切类群后目筛选重置 | ✓ |
| 弹窗打开（川金丝猴） | 标题/学名/习性/保护级别/濒危等级/种群现状均正确填充 ✓ |
| 关闭方式 关闭按钮 / 遮罩层 / Escape | 三种均生效，`body.overflow` 正确恢复 ✓ |
| 导航栏滚动 >80px 加 `.scrolled` | ✓ |
| 注册表单 5 项校验 | 空表单同时报 5 条错误；用户名 1 字符、邮箱无 @、密码 5 位、两次不一致、未勾选协议 逐项均正确拦截 ✓ |
| 密码可见性切换 | password ↔ text ✓ |
| 提交加载态 | 按钮 disabled、文案"注册中..." ✓ |
| 登录表单校验 | 空提交报"请输入有效的邮箱地址"+"请输入密码" ✓ |
| 滚动淡入（Intersection Observer） | 滚动到元素后 13/13 均触发 `.visible` ✓ |

> 说明：实测中首屏以下的 13 个 `.reveal` 元素在未滚动时为 `opacity:0`，滚动进入视口后全部正常显现，符合视差动画设计预期，非缺陷。

## 四、关于评审第 6 条（多头注意力公式）

对 `word/document.xml` 全文检索：`oMath`=0、`Math`=0、`Attention`=0、`MultiHead`=0、`softmax`=0、`注意力`=0、`frac`=0。
`word/media/` 仅有 16 张 PNG（均为平台界面截图），无公式图片；文档 `InlineShapes`=16。

**结论：当前提交版本中不存在多头注意力机制公式**，该问题在现有版本中已不存在（可能作者已自行删除，或评审针对的是更早版本）。修订版将在数据模型章节改为平台自身的实体关系与复杂度分析，不再出现任何无关公式。

## 五、格式层面实测（原 .docx）

- 总页数 49；分节 4 个；表格 5 个；图片 16 张；字数约 17371。
- **355 个段落带 `pageBreakBefore`**（`w:br w:type="page"` 显式分页符为 0），大量手工硬分页。
- **4 个分节的页脚字段数均为 0**，即全文没有页码域 → 页码完全缺失。
- 目录为 TOC 域，但有 19 条 TOC 条目的缓存显示页码与当前 `PAGEREF` 结果不一致（例：`摘 要` 显示 2、域结果 2；`一、绪论` 显示 4、域结果 4；`（二）测试用例` 条目落在 pg3 显示 41、`PAGEREF` 结果 41），且 `首行 摘 要` 条目被挤到第 4 页 → 目录页码与实际不符。
- 正文字号：段落级 `rPr.sz=24`（12pt 小四）与样式 `Normal sz=21`（10.5pt 五号）混用；`heading 2` 为 16pt 黑体加粗、`heading 1` 为 22pt 加粗，均与国开样式（标题不加粗、四号/小四宋体）不符。
- 标题层级错乱：`（一）首页Hero模块实现`、`（三）野生详情弹窗模块实现`、`（一）测试目的` 等大量二级标题使用"正文"样式仅手动加粗，未套用标题样式；`数据流分析`、`非功能需求` 用"标题 2"但正文中缺编号"（三）""（四）"。
- `野生详情弹窗模块实现` 缺"（三）"；`热点资讯展示系统子块说明`、`野生动物详情查看子系统模块说明`、`用户注册与登录系统子块说明` 编号体系（1./2./3.）与正文其他处不一致。
- 参考文献 15 条，但正文仅 `[10]`、`[15]` 两处标注（各 1 处），其余 13 条为"挂而不用"。
- 图表编号重复：图 3-2 出现两次（"系统模块数据结构层次图"与"数据加载流程图"）；图 5-6 出现两次（注册页、登录页）。
- 表 4-1（类群标识符映射表）、表 4-2（物种实体属性表）实际是**图片截图**，非真表格 —— 违反国开"表格为截图"的规定。
- 参考文献未独立成页（第 48 页末尾紧跟结论，第 49 页为参考文献）。
- 摘要约 600 字（符合 ≥300 字要求），但未说明技术选型理由与创新点。
