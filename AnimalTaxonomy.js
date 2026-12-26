/* ===== 三级动物分类数据（每类 8 目，学名与详情已核实修正） ===== */
const animalTaxonomy = {

    // ================================================================
    //  兽类（哺乳纲）8 目
    // ================================================================
    mammals: {
        name: '兽类',
        orders: [
            // ── 灵长目 ──
            {
                id: 'primates',
                name: '灵长目',
                animals: [
                    { name: '川金丝猴',     en: 'Rhinopithecus roxellana',    img: 'res/Img/兽类/灵长目/川金丝猴.jpg',  habits: '群居，以树叶、果实、嫩芽、树皮为主食。白天活动，夜间在高树上休息。群体由一只成年雄性与多只雌性及幼崽组成。', distribution: '中国四川、甘肃、陕西、湖北的岷山、邛崃山、大秦岭等山系。', habitat: '海拔1500–3400米的落叶阔叶林、针阔混交林。', status: '濒危（EN）', population: '约15000只', level: '国家一级保护动物' },
                    { name: '滇金丝猴',     en: 'Rhinopithecus bieti',        img: 'res/Img/兽类/灵长目/滇金丝猴.jpg',  habits: '以松萝为主食，兼食嫩叶、果实。群居，耐寒，是栖息海拔最高的灵长类动物。', distribution: '中国云南西北部和西藏东南部的云岭山脉。', habitat: '海拔3000–4700米的高山暗针叶林。', status: '濒危（EN）', population: '约3000只', level: '国家一级保护动物' },
                    { name: '台湾猴',       en: 'Macaca cyclopis',            img: 'res/Img/兽类/灵长目/台湾猴.jpg',  habits: '群居，昼行性。以果实、嫩叶、昆虫为食。为台湾特有物种。', distribution: '中国台湾岛山区。', habitat: '海拔100–3300米的阔叶林、混交林及竹林。', status: '近危（NT）', population: '约3000–5000只', level: '国家一级保护动物' },
                    { name: '北豚尾猴',     en: 'Macaca leonina',             img: 'res/Img/兽类/灵长目/北豚尾猴.jpg',  habits: '群居，昼行性。以果实、种子、昆虫为食。头顶有暗色"冠毛"，形似猪尾。', distribution: '中国云南南部及西藏东南部。', habitat: '热带雨林、季雨林。', status: '濒危（EN）', population: '数量稀少', level: '国家一级保护动物' },
                    { name: '猕猴',         en: 'Macaca mulatta',             img: 'res/Img/兽类/灵长目/猕猴.jpg',  habits: '群居，杂食性。以果实、种子、昆虫、鸟蛋为食。适应力极强。', distribution: '中国广泛分布于中部、东部及南方各省。', habitat: '森林、灌丛、山地。', status: '无危（LC）', population: '数量较多', level: '国家二级保护动物' },
                    { name: '藏酋猴',       en: 'Macaca thibetana',           img: 'res/Img/兽类/灵长目/藏酋猴.jpg',  habits: '群居，以树叶、果实、竹笋为食。为中国特有猴种，体型较大。', distribution: '中国四川、贵州、云南等地。', habitat: '海拔800–2500米的山地森林。', status: '近危（NT）', population: '数量下降', level: '国家二级保护动物' },
                    { name: '黑叶猴',       en: 'Trachypithecus francoisi',   img: 'res/Img/兽类/灵长目/黑叶猴.jpg',  habits: '群居，以树叶为主食。全身黑色，颊部有白毛。栖息于喀斯特石山。', distribution: '中国广西、贵州、重庆的喀斯特山区。', habitat: '热带和亚热带石灰岩森林。', status: '濒危（EN）', population: '约2000只', level: '国家一级保护动物' },
                    { name: '白头叶猴',     en: 'Trachypithecus leucocephalus', img: 'res/Img/兽类/灵长目/白头叶猴.jpg', habits: '群居，以树叶为主食。头顶白毛、身体黑色，为广西特有物种。', distribution: '中国广西崇左的喀斯特山区（极小区间）。', habitat: '石灰岩山地季雨林。', status: '极危（CR）', population: '约1200只', level: '国家一级保护动物' },
                    { name: '戴帽叶猴',     en: 'Trachypithecus pileatus',    img: 'res/Img/兽类/灵长目/戴帽叶猴.jpg',  habits: '群居，以树叶、果实为食。头顶有深色"帽状"毛发。', distribution: '中国云南西部及西藏东南部。', habitat: '热带和亚热带常绿阔叶林。', status: '濒危（EN）', population: '数量稀少', level: '国家一级保护动物' },
                    { name: '黔金丝猴',     en: 'Rhinopithecus brelichi',     img: 'res/Img/兽类/灵长目/黔金丝猴.jpg', habits: '群居，以树叶、嫩芽、树皮为主食。仅分布于贵州梵净山。', distribution: '中国贵州梵净山国家级自然保护区。', habitat: '海拔1400–2200米的常绿落叶阔叶混交林。', status: '极危（CR）', population: '约800只', level: '国家一级保护动物' },
                    { name: '西白眉长臂猿', en: 'Hoolock hoolock',            img: 'res/Img/兽类/灵长目/西白眉长臂猿.jpg', habits: '树栖，一夫一妻制。以果实、嫩叶为食。善鸣叫，晨间有嘹亮对唱。', distribution: '中国云南西部高黎贡山一带。', habitat: '热带和亚热带常绿阔叶林。', status: '濒危（EN）', population: '不足150只（中国）', level: '国家一级保护动物' },
                    { name: '东白眉长臂猿', en: 'Hoolock leuconedys',         img: 'res/Img/兽类/灵长目/东白眉长臂猿.jpg',  habits: '树栖，一夫一妻制。以果实、嫩叶为食。雄性眉白色、雌性眉不明显。', distribution: '中国云南西部怒江以西。', habitat: '热带和亚热带常绿阔叶林。', status: '极危（CR）', population: '不足50只（中国）', level: '国家一级保护动物' },
                ]
            },
            // ── 食肉目 ──
            {
                id: 'carnivora',
                name: '食肉目',
                animals: [
                    { name: '大熊猫',       en: 'Ailuropoda melanoleuca',     img: 'res/Img/兽类/食肉目/大熊猫.jpg', habits: '以竹子为主食，日食量12–38公斤。每天花费10–16小时进食。独居，有领地意识。', distribution: '中国四川、陕西、甘肃的岷山、邛崃山、大相岭、小相岭和秦岭等山系。', habitat: '海拔1500–3500米的温带森林，竹林茂密的山区。', status: '易危（VU）', population: '约1864只（野外）', level: '国家一级保护动物' },
                    { name: '雪豹',         en: 'Panthera uncia',             img: 'res/Img/兽类/食肉目/雪豹.jpg',  habits: '独居，晨昏活动。以岩羊、旱獭等为食。善攀岩，有"雪山之王"之称。', distribution: '中国青藏高原及周边山脉：新疆、西藏、青海、甘肃、四川。', habitat: '海拔3000–5500米的高山裸岩、草甸和灌丛。', status: '易危（VU）', population: '约2000–2500只（中国）', level: '国家一级保护动物' },
                    { name: '东北虎',       en: 'Panthera tigris altaica',    img: 'res/Img/兽类/食肉目/东北虎.jpg',  habits: '独居，夜行性。以野猪、马鹿、狍子等大型有蹄类为食。领地可达数百平方公里。', distribution: '中国东北长白山、完达山及老爷岭一带；俄罗斯远东地区。', habitat: '温带针阔混交林。', status: '濒危（EN）', population: '约50–60只（中国野外）', level: '国家一级保护动物' },
                    { name: '狼',           en: 'Canis lupus',                img: 'res/Img/兽类/食肉目/狼.jpg',  habits: '群居，以有蹄类、啮齿类为食。领域性强，群体协作捕猎。', distribution: '中国北方及西部大部分地区。', habitat: '草原、森林、荒漠。', status: '无危（LC）', population: '数量稳定但局部下降', level: '国家二级保护动物' },
                    { name: '亚洲胡狼',     en: 'Canis aureus',               img: 'res/Img/兽类/食肉目/亚洲胡狼.jpg',  habits: '杂食性，以小型哺乳动物、鸟类、腐肉为食。晨昏活动，常成对或小群活动。', distribution: '中国新疆西南部及西藏西部边缘。', habitat: '荒漠、半荒漠、灌丛。', status: '无危（LC）', population: '中国境内极为稀少', level: '国家二级保护动物' },
                    { name: '豺',           en: 'Cuon alpinus',               img: 'res/Img/兽类/食肉目/豺.jpg',  habits: '群居，以有蹄类为食。协作捕猎，可围攻大型猎物。', distribution: '中国南方及西部山区，但分布极度破碎。', habitat: '山地森林、灌丛。', status: '濒危（EN）', population: '数量急剧下降', level: '国家一级保护动物' },
                    { name: '藏狐',         en: 'Vulpes ferrilata',           img: 'res/Img/兽类/食肉目/藏狐.jpg',  habits: '独居或成对活动。以高原鼠兔为主食。面部方正，为青藏高原特有。', distribution: '中国青藏高原。', habitat: '海拔3500–5200米的高寒草原。', status: '无危（LC）', population: '数量相对稳定', level: '国家二级保护动物' },
                    { name: '沙狐',         en: 'Vulpes corsac',              img: 'res/Img/兽类/食肉目/沙狐.jpg',  habits: '独居或成对，以啮齿类、鸟类为食。善奔跑，耐干旱。', distribution: '中国内蒙古、新疆、甘肃的荒漠和半荒漠。', habitat: '荒漠草原、半荒漠。', status: '无危（LC）', population: '数量下降', level: '国家二级保护动物' },
                    { name: '赤狐',         en: 'Vulpes vulpes',              img: 'res/Img/兽类/食肉目/赤狐.jpg', habits: '独居，杂食性。以啮齿类、鸟类、果实为食。分布最广的食肉动物之一。', distribution: '中国大部分地区。', habitat: '森林、草原、农田、城市边缘。', status: '无危（LC）', population: '数量较多', level: '国家"三有"保护动物' },
                    { name: '马来熊',       en: 'Helarctos malayanus',        img: 'res/Img/兽类/食肉目/马来熊.jpg', habits: '树栖，杂食性。以蜂蜜、昆虫、果实为食。体型最小的熊。胸前有U形黄斑。', distribution: '中国云南南部及西藏东南部。', habitat: '热带雨林。', status: '易危（VU）', population: '极为稀少', level: '国家一级保护动物' },
                    { name: '棕熊',         en: 'Ursus arctos',               img: 'res/Img/兽类/食肉目/棕熊.jpg',  habits: '独居，杂食性。以植物根茎、浆果、鱼类、有蹄类为食。冬眠。', distribution: '中国东北、西北及青藏高原。', habitat: '森林、高山草甸、冻原。', status: '无危（LC）', population: '约15000–20000只（中国）', level: '国家二级保护动物' },
                    { name: '黑熊',         en: 'Ursus thibetanus',           img: 'res/Img/兽类/食肉目/黑熊.jpg',  habits: '独居，杂食性。以果实、嫩叶、昆虫、小型动物为食。胸前有V形白斑。善爬树。', distribution: '中国大部分山林地区。', habitat: '温带和亚热带森林。', status: '易危（VU）', population: '数量下降', level: '国家二级保护动物' },
                    { name: '小熊猫',       en: 'Ailurus fulgens',            img: 'res/Img/兽类/食肉目/小熊猫.jpg',  habits: '独居，以竹叶、竹笋为主食，兼食果实、鸟蛋。善攀爬，晨昏活动。', distribution: '中国四川、云南、西藏的横断山区。', habitat: '海拔1500–4800米的温带森林。', status: '濒危（EN）', population: '不足10000只（全球）', level: '国家二级保护动物' },
                ]
            },
            // ── 偶蹄目 ──
            {
                id: 'artiodactyla',
                name: '偶蹄目',
                animals: [
                    { name: '野牦牛',       en: 'Bos mutus',                  img: 'res/Img/兽类/偶蹄目/野牦牛.jpg',  habits: '群居，耐寒。以高山草本植物和地衣为食。雄性体重可达1000公斤以上。', distribution: '中国青藏高原，主要分布在西藏、青海、新疆的高海拔区域。', habitat: '海拔4000–6000米的高寒草原、荒漠。', status: '易危（VU）', population: '约15000头', level: '国家一级保护动物' },
                    { name: '野骆驼',       en: 'Camelus ferus',              img: 'res/Img/兽类/偶蹄目/野骆驼.jpg',  habits: '群居，耐旱耐寒。以荒漠植物为食，可数日不饮水。双峰野骆驼为极危物种。', distribution: '中国新疆罗布泊、塔克拉玛干沙漠及甘肃安西。', habitat: '极端干旱荒漠、戈壁。', status: '极危（CR）', population: '不足1000峰（全球）', level: '国家一级保护动物' },
                    { name: '林麝',         en: 'Moschus berezovskii',        img: 'res/Img/兽类/偶蹄目/林麝.jpg',  habits: '独居，晨昏活动。以树叶、苔藓、地衣为食。雄性有獠牙和麝腺。', distribution: '中国秦岭以南各省及青藏高原东部。', habitat: '海拔800–3500米的针阔混交林。', status: '濒危（EN）', population: '数量急剧下降', level: '国家一级保护动物' },
                    { name: '马麝',         en: 'Moschus chrysogaster',       img: 'res/Img/兽类/偶蹄目/马麝.jpg',  habits: '独居，以高山植物、地衣为食。雄性产麝香。栖息于高海拔山区。', distribution: '中国青藏高原及周边高山区域。', habitat: '海拔2500–5000米的高山灌丛和草甸。', status: '濒危（EN）', population: '数量下降', level: '国家一级保护动物' },
                    { name: '黑麝',         en: 'Moschus fuscus',             img: 'res/Img/兽类/偶蹄目/黑麝.jpg',  habits: '独居，晨昏活动。以树叶、苔藓为食。体色深褐。分布于高黎贡山一带。', distribution: '中国云南西北部和西藏东南部。', habitat: '海拔2500–4200米的高山针叶林。', status: '濒危（EN）', population: '极为稀少', level: '国家一级保护动物' },
                    { name: '安徽麝',       en: 'Moschus anhuiensis',         img: 'res/Img/兽类/偶蹄目/安徽麝.jpg', habits: '独居，以树叶、草类为食。为安徽大别山特有种。', distribution: '中国安徽大别山区。', habitat: '海拔500–1700米的阔叶林和灌丛。', status: '濒危（EN）', population: '不足1000只', level: '国家一级保护动物' },
                    { name: '獐',           en: 'Hydropotes inermis',         img: 'res/Img/兽类/偶蹄目/獐.jpg', habits: '独居或成对。以草类、水生植物为食。无角，雄性有獠牙。善游泳。', distribution: '中国长江中下游及沿海湿地。', habitat: '芦苇沼泽、河边草地。', status: '易危（VU）', population: '数量下降', level: '国家二级保护动物' },
                    { name: '黑麂',         en: 'Muntiacus crinifrons',       img: 'res/Img/兽类/偶蹄目/黑麂.jpg',  habits: '独居，以树叶、果实、草类为食。额部有长簇黑毛，为中国特有种。', distribution: '中国浙江、安徽、江西、福建的山区。', habitat: '海拔500–1500米的亚热带常绿阔叶林。', status: '易危（VU）', population: '约7000–9000只', level: '国家一级保护动物' },
                    { name: '贡山麂',       en: 'Muntiacus gongshanensis',    img: 'res/Img/兽类/偶蹄目/贡山麂.jpg',  habits: '独居，以树叶、嫩草为食。为云南贡山特有种。', distribution: '中国云南西北部贡山一带。', habitat: '海拔2000–3500米的常绿阔叶林和针阔混交林。', status: '濒危（EN）', population: '极为稀少', level: '国家二级保护动物' },
                    { name: '海南麂',       en: 'Muntiacus nigripes',         img: 'res/Img/兽类/偶蹄目/海南麂.jpg',  habits: '独居，以树叶、果实为食。为海南岛特有亚种。', distribution: '中国海南岛中南部山区。', habitat: '热带雨林和季雨林。', status: '近危（NT）', population: '数量稀少', level: '国家二级保护动物' },
                    { name: '梅花鹿',       en: 'Cervus nippon',              img: 'res/Img/兽类/偶蹄目/梅花鹿.jpg',  habits: '群居，以草类、树叶、嫩枝为食。体侧有白斑，夏季明显。', distribution: '中国东北、华北、华东及四川等地的保护区中。', habitat: '森林边缘、草地。', status: '濒危（EN）', population: '野外约1500只', level: '国家一级保护动物' },
                    { name: '马鹿',         en: 'Cervus canadensis',          img: 'res/Img/兽类/偶蹄目/马鹿.jpg',  habits: '群居，以草类、树叶、树皮为食。雄性有大型鹿角，秋季发情鸣叫。', distribution: '中国东北、西北及青藏高原。', habitat: '森林、高山草甸。', status: '无危（LC）', population: '数量相对稳定', level: '国家二级保护动物' },
                    { name: '西藏马鹿',     en: 'Cervus wallichii',           img: 'res/Img/兽类/偶蹄目/西藏马鹿.jpg',  habits: '群居，以草类、灌木嫩枝为食。为青藏高原特有亚种。', distribution: '中国西藏南部及东南部。', habitat: '海拔3000–5000米的高山草甸和灌丛。', status: '易危（VU）', population: '数量下降', level: '国家二级保护动物' },
                ]
            },
            // ── 奇蹄目 ──
            {
                id: 'perissodactyla',
                name: '奇蹄目',
                animals: [
                    { name: '普氏野马',     en: 'Equus ferus przewalskii',    img: 'res/Img/兽类/奇蹄目/普氏野马.jpg',  habits: '群居，一夫多妻制。以禾本科、莎草科植物为食。是世界上唯一现存的野马。', distribution: '中国新疆卡拉麦里山、甘肃敦煌西湖（已野外放归）。', habitat: '荒漠、半荒漠草原。', status: '濒危（EN）', population: '约700匹（全球圈养+野外）', level: '国家一级保护动物' },
                    { name: '蒙古野驴',     en: 'Equus hemionus',             img: 'res/Img/兽类/奇蹄目/蒙古野驴.jpg',  habits: '群居，季节性迁徙。善奔跑，时速可达70公里。以荒漠草本植物为食，耐干旱。', distribution: '中国内蒙古、新疆、甘肃的荒漠地区。', habitat: '荒漠、半荒漠草原及戈壁。', status: '近危（NT）', population: '约8000头（中国）', level: '国家一级保护动物' },
                    { name: '藏野驴',       en: 'Equus kiang',                img: 'res/Img/兽类/奇蹄目/藏野驴.jpg',  habits: '群居，以高原草本植物为食。善奔跑。体色棕红，腹部白色。', distribution: '中国青藏高原，西藏、青海、新疆南部。', habitat: '海拔4000–5500米的高寒草原。', status: '无危（LC）', population: '数量相对稳定', level: '国家一级保护动物' },
                ]
            },
            // ── 鲸目 ──
            {
                id: 'cetacea',
                name: '鲸目',
                animals: [
                    { name: '中华白海豚',   en: 'Sousa chinensis',            img: 'res/Img/兽类/鲸目/中华白海豚.jpg', habits: '群居，以鱼类为食。体色随年龄从深灰变为粉白色，被誉为"海上大熊猫"。', distribution: '中国东南沿海，珠江口、厦门湾、北部湾等水域。', habitat: '近岸浅海、河口及港湾水域，水深通常不超过25米。', status: '易危（VU）', population: '约2000–2500头（珠江口）', level: '国家一级保护动物' },
                    { name: '长江江豚',     en: 'Neophocaena asiaeorientalis', img: 'res/Img/兽类/鲸目/长江江豚.jpg', habits: '群居，以小型鱼类、虾类为食。嘴角上扬，被称为"微笑天使"。', distribution: '中国长江中下游干流及鄱阳湖、洞庭湖。', habitat: '淡水河流、湖泊。', status: '极危（CR）', population: '约1249头', level: '国家一级保护动物' },
                    { name: '布氏鲸',       en: 'Balaenoptera edeni',         img: 'res/Img/兽类/鲸目/布氏鲸.jpg',  habits: '以小型鱼群和磷虾为食。常单独或成对活动，偶尔形成小群。', distribution: '中国南海及台湾海峡海域。', habitat: '热带和亚热带海域。', status: '数据缺乏（DD）', population: '数量不明', level: '国家一级保护动物' },
                    { name: '大村鲸',       en: 'Balaenoptera omurai',        img: 'res/Img/兽类/鲸目/大村鲸.jpg',  habits: '以磷虾和小型鱼类为食。2003年才被确认为独立物种。', distribution: '中国南海及东海海域偶见。', habitat: '热带和温带海域。', status: '数据缺乏（DD）', population: '数量极少', level: '国家一级保护动物' },
                    { name: '长须鲸',       en: 'Balaenoptera physalus',      img: 'res/Img/兽类/鲸目/长须鲸.jpg',  habits: '以磷虾、小型鱼类为食。体长可达27米，是仅次于蓝鲸的第二大动物。', distribution: '全球各大洋，中国黄海、东海、南海均有分布。', habitat: '深海及近海。', status: '易危（VU）', population: '全球约10万头', level: '国家一级保护动物' },
                    { name: '大翅鲸',       en: 'Megaptera novaeangliae',     img: 'res/Img/兽类/鲸目/大翅鲸.jpg',  habits: '以磷虾和小鱼为食。以跃出水面和复杂鸣唱闻名。有长距离洄游习性。', distribution: '中国南海、东海及台湾东部海域。', habitat: '热带繁殖区和极地觅食区之间的海洋。', status: '无危（LC）', population: '全球约8万头', level: '国家一级保护动物' },
                    { name: '恒河豚',       en: 'Platanista gangetica',       img: 'res/Img/兽类/鲸目/恒河豚.jpg',  habits: '淡水豚类，以鱼类和虾类为食。视力极弱，依靠回声定位。', distribution: '南亚恒河–印度河水系；中国境内无自然分布。', habitat: '大型淡水河流。', status: '濒危（EN）', population: '约3500头（全球）', level: '未列入（非中国分布）' },
                    { name: '条纹原海豚',   en: 'Stenella coeruleoalba',      img: 'res/Img/兽类/鲸目/条纹原海豚.jpg',  habits: '群居，以鱼类和鱿鱼为食。体侧有蓝白相间条纹，善跳跃。', distribution: '全球热带至温带海域，中国南海、东海有分布。', habitat: '大洋和近海。', status: '无危（LC）', population: '数量较多', level: '国家二级保护动物' },
                    { name: '飞旋原海豚',   en: 'Stenella longirostris',      img: 'res/Img/兽类/鲸目/飞旋原海豚.jpg',  habits: '群居，以小型鱼类为食。以跃出水面并旋转身体闻名。', distribution: '全球热带海域，中国南海有分布。', habitat: '热带大洋。', status: '无危（LC）', population: '数量较多', level: '国家二级保护动物' },
                    { name: '真海豚',       en: 'Delphinus delphis',          img: 'res/Img/兽类/鲸目/真海豚.jpg',  habits: '群居，以鱼类和鱿鱼为食。体侧有沙漏状黄白花纹，游泳速度快。', distribution: '全球温带至热带海域，中国沿海均有分布。', habitat: '大洋和近海。', status: '无危（LC）', population: '数量较多', level: '国家二级保护动物' },
                    { name: '里氏海豚',     en: 'Grampus griseus',            img: 'res/Img/兽类/鲸目/里氏海豚.jpg',  habits: '群居，以鱿鱼为主食。体表常有白色划痕。头部钝圆无喙。', distribution: '全球温带至热带海域，中国东海、南海有分布。', habitat: '深海及近海。', status: '无危（LC）', population: '数量较多', level: '国家二级保护动物' },
                    { name: '瓜头鲸',       en: 'Peponocephala electra',      img: 'res/Img/兽类/鲸目/瓜头鲸.jpg', habits: '群居，以鱼类和鱿鱼为食。头部尖似瓜形，常大规模集群。', distribution: '全球热带海域，中国南海有分布。', habitat: '热带大洋。', status: '无危（LC）', population: '数量较多', level: '国家二级保护动物' },
                ]
            },
            // ── 啮齿目 ──
            {
                id: 'rodentia',
                name: '啮齿目',
                animals: [
                    { name: '巨松鼠',       en: 'Ratufa bicolor',             img: 'res/Img/兽类/啮齿目/巨松鼠.jpg', habits: '树栖，白天活动。以果实、嫩叶、昆虫为食。体长可达90厘米，为中国体型最大松鼠。', distribution: '中国云南、广西、海南等热带和南亚热带地区。', habitat: '热带雨林和季雨林的高大树冠层。', status: '近危（NT）', population: '数量稀少', level: '国家二级保护动物' },
                    { name: '河狸',         en: 'Castor fiber',               img: 'res/Img/兽类/啮齿目/河狸.jpg',  habits: '夜行性，善游泳和潜水。以杨、柳树皮和嫩枝为食。能修筑水坝和巢穴。', distribution: '中国新疆阿尔泰地区的布尔根河流域。', habitat: '河谷林地和湿地。', status: '濒危（EN）', population: '约500–800只', level: '国家一级保护动物' },
                ]
            },
            // ── 鳞甲目 ──
            {
                id: 'pholidota',
                name: '鳞甲目',
                animals: [
                    { name: '穿山甲',   en: 'Manis pentadactyla',         img: 'res/Img/兽类/鳞甲目/中华穿山甲.jpg', habits: '独居、夜行性。以白蚁和蚂蚁为主食，无牙齿，靠长舌（可达40cm）舔食。遇险时蜷缩成球。', distribution: '中国长江以南各省，包括台湾、海南。', habitat: '丘陵地带的阔叶林、针阔混交林和灌丛。', status: '极危（CR）', population: '数量严重下降', level: '国家一级保护动物' },
                    { name: '马来穿山甲',   en: 'Manis javanica',             img: 'res/Img/兽类/鳞甲目/马来穿山甲.jpg',  habits: '独居、夜行性。以蚂蚁和白蚁为食。善爬树，尾长可缠绕。', distribution: '中国云南南部（可能已野外灭绝）；东南亚各国。', habitat: '热带雨林和季雨林。', status: '极危（CR）', population: '中国野外可能已灭绝', level: '国家一级保护动物' },
                    { name: '印度穿山甲',   en: 'Manis crassicaudata',        img: 'res/Img/兽类/鳞甲目/印度穿山甲.jpg',  habits: '独居、夜行性。以蚂蚁和白蚁为食。鳞片坚硬，遇敌时蜷成球状。', distribution: '中国云南西部边缘地区；印度、斯里兰卡。', habitat: '热带森林和草原。', status: '濒危（EN）', population: '数量极稀少', level: '国家一级保护动物' },
                ]
            },
          
        ]
    },

    // ================================================================
    //  鸟类（鸟纲）8 目
    // ================================================================
    birds: {
        name: '鸟类',
        orders: [
            // ── 鹳形目 ──
            {
                id: 'ciconiiformes',
                name: '鹳形目',
                animals: [
                    { name: '朱鹮',         en: 'Nipponia nippon',            img: 'res/Img/鸟类/鹳形目/朱鹮.jpg', habits: '栖息于水田、河流、池塘附近。以小鱼、泥鳅、蛙、昆虫为食。繁殖期3–5月，每窝产卵2–4枚。', distribution: '中国陕西洋县、河南董寨等地；日本、韩国亦有分布。', habitat: '温带丘陵地带的湿地、稻田、河流沿岸。', status: '濒危（EN）', population: '约7000只（全球）', level: '国家一级保护动物' },
                    { name: '东方白鹳',     en: 'Ciconia boyciana',           img: 'res/Img/鸟类/鹳形目/东方白鹳.jpg',  habits: '涉禽，以鱼类、蛙类、昆虫为食。在高大乔木或电线杆上筑巢，巢穴直径可达2米。', distribution: '中国东北繁殖，长江中下游及沿海地区越冬。', habitat: '湿地、沼泽、浅水湖泊及河流沿岸。', status: '濒危（EN）', population: '约3000只（全球）', level: '国家一级保护动物' },
                    { name: '黑鹳',         en: 'Ciconia nigra',              img: 'res/Img/鸟类/鹳形目/黑鹳.jpg',  habits: '涉禽，以鱼类、蛙类为食。体羽大部黑色具紫绿色光泽，腹部白色。警觉性极高。', distribution: '中国北方繁殖，长江以南越冬。', habitat: '山间溪流、湖泊、沼泽。', status: '近危（NT）', population: '约1000–2000只（中国）', level: '国家一级保护动物' },
                    { name: '白鹳',         en: 'Ciconia ciconia',            img: 'res/Img/鸟类/鹳形目/白鹳.jpg',  habits: '涉禽，以鱼类、蛙类、昆虫为食。全身白色，翅尖黑色。多在建筑物上筑巢。', distribution: '中国新疆西部偶见；主要分布于欧洲和非洲。', habitat: '湿地、农田、草原。', status: '无危（LC）', population: '中国偶见', level: '国家一级保护动物' },
                    { name: '秃鹳',         en: 'Leptoptilos javanicus',      img: 'res/Img/鸟类/鹳形目/秃鹳.jpg',  habits: '涉禽，以鱼类、蛙类、腐肉为食。头颈裸露无羽。体型大。', distribution: '中国云南南部偶见；南亚和东南亚分布。', habitat: '湿地、沼泽、稻田。', status: '易危（VU）', population: '中国极为稀少', level: '国家二级保护动物' },
                ]
            },
            // ── 鹤形目 ──
            {
                id: 'gruiformes',
                name: '鹤形目',
                animals: [
                    { name: '丹顶鹤',       en: 'Grus japonensis',            img: 'res/Img/鸟类/鹤形目/丹顶鹤.jpg', habits: '迁徙鸟类，一夫一妻制。以鱼类、水生植物根茎、软体动物为食。繁殖期有华丽对舞。', distribution: '中国东北、内蒙古繁殖；江苏盐城、江西鄱阳湖等地越冬。', habitat: '芦苇沼泽、湿地、浅水湖泊及沿海滩涂。', status: '濒危（EN）', population: '约3000只（全球）', level: '国家一级保护动物' },
                    { name: '白鹤',         en: 'Grus leucogeranus',          img: 'res/Img/鸟类/鹤形目/白鹤.jpg',  habits: '迁徙鸟类，以水生植物根茎为主食。每年在鄱阳湖越冬种群占全球98%以上。', distribution: '中国鄱阳湖为主要越冬地；西伯利亚繁殖。', habitat: '浅水湿地、湖泊沼泽。', status: '极危（CR）', population: '约4000只（全球）', level: '国家一级保护动物' },
                    { name: '花田鸡',       en: 'Coturnicops exquisitus',     img: 'res/Img/鸟类/鹤形目/花田鸡.jpg',  habits: '小型秧鸡，隐蔽于草丛中。以昆虫、草籽为食。迁徙时经过中国东部。', distribution: '中国东北繁殖，东南沿海越冬。', habitat: '湿草地、沼泽。', status: '易危（VU）', population: '数量稀少', level: '国家二级保护动物' },
                    { name: '长脚秧鸡',     en: 'Crex crex',                  img: 'res/Img/鸟类/鹤形目/长脚秧鸡.jpg',  habits: '隐蔽于高草中，以昆虫、草籽为食。鸣声如锯木声。迁徙经过中国西北。', distribution: '中国新疆西部偶见。', habitat: '湿草地、农田。', status: '无危（LC）', population: '中国极为稀少', level: '国家二级保护动物' },
                    { name: '棕背田鸡',     en: 'Zapornia bicolor',           img: 'res/Img/鸟类/鹤形目/棕背田鸡.jpg', habits: '以昆虫、软体动物为食。栖息于山区溪流和沼泽。', distribution: '中国云南、四川、西藏的山区。', habitat: '海拔1000–3500米的山间湿地。', status: '无危（LC）', population: '数量稀少', level: '国家二级保护动物' },
                    { name: '沙丘鹤',       en: 'Antigone canadensis',        img: 'res/Img/鸟类/鹤形目/沙丘鹤.jpg', habits: '以谷物、昆虫、小型脊椎动物为食。偶见于中国东北。', distribution: '中国东北偶见；主要分布于北美。', habitat: '湿地、草原、农田。', status: '无危（LC）', population: '中国迷鸟', level: '国家二级保护动物' },
                    { name: '白枕鹤',       en: 'Antigone vipio',             img: 'res/Img/鸟类/鹤形目/白枕鹤.jpg',  habits: '迁徙鸟类，以植物根茎、种子、小鱼为食。枕部白色。', distribution: '中国东北繁殖，长江中下游越冬。', habitat: '湿地、沼泽、浅水湖泊。', status: '易危（VU）', population: '约6000–7000只（全球）', level: '国家一级保护动物' },
                    { name: '赤颈鹤',       en: 'Antigone antigone',          img: 'res/Img/鸟类/鹤形目/赤颈鹤.jpg',  habits: '以植物根茎、昆虫、小型脊椎动物为食。头颈红色。', distribution: '中国云南南部偶见；南亚和东南亚。', habitat: '湿地、稻田、草原。', status: '易危（VU）', population: '中国极为稀少', level: '国家一级保护动物' },
                ]
            },
            // ── 隼形目 ──
            {
                id: 'falconiformes',
                name: '隼形目',
                animals: [
                    { name: '金雕',         en: 'Aquila chrysaetos',          img: 'res/Img/鸟类/隼形目/金雕.jpg', habits: '猛禽，以中小型哺乳动物和鸟类为食。翼展可达2.3米，俯冲时速超240公里。', distribution: '中国广泛分布于西北、华北、东北及青藏高原。', habitat: '山地森林、草原、荒漠。', status: '近危（NT）', population: '数量相对稳定', level: '国家一级保护动物' },
                    { name: '游隼',         en: 'Falco peregrinus',           img: 'res/Img/鸟类/隼形目/游隼.jpg', habits: '猛禽，以鸟类为食。俯冲时速可达390公里，是地球上最快的动物。', distribution: '中国广泛分布。', habitat: '山地、悬崖、城市高楼。', status: '无危（LC）', population: '数量恢复中', level: '国家二级保护动物' },
                    { name: '猛隼',         en: 'Falco severus',              img: 'res/Img/鸟类/隼形目/猛隼.jpg', habits: '小型猛禽，以昆虫和小鸟为食。飞行迅速灵活。', distribution: '中国云南、广西、海南。', habitat: '热带雨林边缘、开阔林地。', status: '近危（NT）', population: '极为稀少', level: '国家二级保护动物' },
                    { name: '矛隼',         en: 'Falco rusticolus',           img: 'res/Img/鸟类/隼形目/矛隼.jpg', habits: '北极猛禽，以松鸡、野兔为食。最大型隼类。冬季偶见于中国东北。', distribution: '中国黑龙江、内蒙古东北部冬候鸟。', habitat: '北极冻原、开阔草原。', status: '无危（LC）', population: '中国偶见', level: '国家一级保护动物' },
                    { name: '燕隼',         en: 'Falco subbuteo',             img: 'res/Img/鸟类/隼形目/燕隼.jpg', habits: '小型猛禽，以昆虫和小鸟为食。飞行似燕，灵活快速。', distribution: '中国广泛分布（夏候鸟）。', habitat: '开阔林地、农田、草原。', status: '无危（LC）', population: '数量较多', level: '国家二级保护动物' },
                    { name: '灰背隼',       en: 'Falco columbarius',          img: 'res/Img/鸟类/隼形目/灰背隼.jpg', habits: '小型猛禽，以小型鸟类为食。飞行低而快速。', distribution: '中国大部分地区（冬候鸟）。', habitat: '开阔地带、海岸、农田。', status: '无危（LC）', population: '数量相对稳定', level: '国家二级保护动物' },
                    { name: '猎隼',         en: 'Falco cherrug',              img: 'res/Img/鸟类/隼形目/猎隼.jpg', habits: '猛禽，以啮齿动物和鸟类为食。大型隼类，善高空盘旋。', distribution: '中国西北、华北、东北的开阔地带。', habitat: '草原、荒漠、半荒漠。', status: '濒危（EN）', population: '数量下降', level: '国家一级保护动物' },
                ]
            },
            // ── 鸡形目 ──
            {
                id: 'galliformes',
                name: '鸡形目',
                animals: [
                    { name: '褐马鸡',       en: 'Crossoptilon mantchuricum',  img: 'res/Img/鸟类/鸡形目/褐马鸡.jpg', habits: '群居，以植物根茎、种子、昆虫为食。尾羽华丽，曾被用作武将头盔装饰。', distribution: '中国山西、河北西部及北京西部山区。', habitat: '海拔1500–2600米的山地森林和灌丛。', status: '易危（VU）', population: '约17000只', level: '国家一级保护动物' },
                    { name: '绿孔雀',       en: 'Pavo muticus',               img: 'res/Img/鸟类/鸡形目/绿孔雀.jpg', habits: '群居，雄鸟有华丽尾屏。以种子、果实、昆虫为食。是中国原生孔雀物种。', distribution: '中国云南南部和西部。', habitat: '热带和亚热带季雨林、稀树草原。', status: '濒危（EN）', population: '不足500只（中国野外）', level: '国家一级保护动物' },
                    { name: '蓝腹鹇',       en: 'Lophura swinhoii',           img: 'res/Img/鸟类/鸡形目/蓝腹鹇.jpg', habits: '以植物种子、嫩叶、昆虫为食。雄鸟羽色蓝黑具光泽。为台湾特有种。', distribution: '中国台湾岛中低海拔山区。', habitat: '海拔300–2300米的阔叶林。', status: '近危（NT）', population: '数量相对稳定', level: '国家一级保护动物' },
                    { name: '黑鹇',         en: 'Lophura leucomelanos',       img: 'res/Img/鸟类/鸡形目/黑鹇.jpg', habits: '以种子、昆虫、嫩叶为食。雄鸟全身蓝黑色。', distribution: '中国西藏南部及云南西北部。', habitat: '海拔1500–3500米的山地森林。', status: '无危（LC）', population: '数量相对稳定', level: '国家二级保护动物' },
                    { name: '白鹇',         en: 'Lophura nycthemera',         img: 'res/Img/鸟类/鸡形目/白鹇.jpg',  habits: '以种子、果实、昆虫为食。雄鸟全身白色具黑纹，尾羽长而飘逸。', distribution: '中国南方各省山区。', habitat: '亚热带常绿阔叶林。', status: '无危（LC）', population: '数量较多', level: '国家二级保护动物' },
                    { name: '蓝马鸡',       en: 'Crossoptilon auritum',       img: 'res/Img/鸟类/鸡形目/蓝马鸡.jpg',  habits: '群居，以植物根茎、种子为食。羽色蓝灰，耳羽簇白色。中国特有种。', distribution: '中国青海、甘肃、宁夏、四川北部。', habitat: '海拔2000–4000米的高山灌丛和森林。', status: '近危（NT）', population: '数量下降', level: '国家二级保护动物' },
                    { name: '藏马鸡',       en: 'Crossoptilon harmani',       img: 'res/Img/鸟类/鸡形目/藏马鸡.jpg',  habits: '群居，以植物根茎、种子为食。羽色灰白。西藏特有种。', distribution: '中国西藏东南部。', habitat: '海拔3000–5000米的高山灌丛。', status: '近危（NT）', population: '数量下降', level: '国家二级保护动物' },
                    { name: '白马鸡',       en: 'Crossoptilon crossoptilon',   img: 'res/Img/鸟类/鸡形目/白马鸡.jpg',  habits: '群居，以植物根茎、种子为食。全身白色，翅尖和尾羽蓝黑。', distribution: '中国四川西部、云南西北部、西藏东部。', habitat: '海拔3000–4600米的高山森林和灌丛。', status: '近危（NT）', population: '数量下降', level: '国家二级保护动物' },
                ]
            },
            // ── 雁形目 ──
            {
                id: 'anseriformes',
                name: '雁形目',
                animals: [
                    { name: '中华秋沙鸭',   en: 'Mergus squamatus',           img: 'res/Img/鸟类/雁形目/中华秋沙鸭.jpg', habits: '潜水捕食鱼类，筑巢于树洞中。每窝产卵6–11枚。迁徙季节集群活动。', distribution: '中国东北部繁殖；长江流域及以南越冬。俄罗斯远东也有分布。', habitat: '清澈的山溪、河流。', status: '濒危（EN）', population: '约3000–4000只（全球）', level: '国家一级保护动物' },
                    { name: '大天鹅',       en: 'Cygnus cygnus',              img: 'res/Img/鸟类/雁形目/大天鹅.jpg', habits: '迁徙鸟类，一夫一妻制。以水生植物根茎和种子为食。飞行高度可达9000米。', distribution: '中国北方繁殖；黄河流域、长江中下游及沿海湿地越冬。', habitat: '大型湖泊、水库、河口湿地。', status: '无危（LC）', population: '数量较多', level: '国家二级保护动物' },
                    { name: '小天鹅',       en: 'Cygnus columbianus',         img: 'res/Img/鸟类/雁形目/小天鹅.jpg', habits: '迁徙鸟类。以水生植物根茎为食。嘴基黄色区域比大天鹅小。', distribution: '中国长江中下游及沿海湿地越冬。', habitat: '大型湖泊、河口湿地。', status: '无危（LC）', population: '数量较多', level: '国家二级保护动物' },
                    { name: '鸳鸯',         en: 'Aix galericulata',           img: 'res/Img/鸟类/雁形目/鸳鸯.jpg',  habits: '以植物种子、昆虫、小鱼为食。雄鸟羽色极为艳丽。在中国文化中象征爱情。', distribution: '中国东北繁殖，南方越冬。', habitat: '山间溪流、湖泊。', status: '无危（LC）', population: '数量较多', level: '国家二级保护动物' },
                    { name: '花脸鸭',       en: 'Sibirionetta formosa',       img: 'res/Img/鸟类/雁形目/花脸鸭.jpg',  habits: '以植物种子、水生昆虫为食。雄鸟面部有黄绿黑相间花纹。', distribution: '迁徙经过中国东部，越冬于长江以南。', habitat: '湖泊、稻田、河口。', status: '无危（LC）', population: '数量下降', level: '国家二级保护动物' },
                    { name: '青头潜鸭',     en: 'Aythya baeri',               img: 'res/Img/鸟类/雁形目/青头潜鸭.jpg',  habits: '潜水取食水生植物和昆虫。雄鸟头颈墨绿。极危物种。', distribution: '中国东北繁殖，长江中下游越冬。', habitat: '淡水湖泊、沼泽。', status: '极危（CR）', population: '不足1000只（全球）', level: '国家一级保护动物' },
                    { name: '云石斑鸭',     en: 'Marmaronetta angustirostris', img: 'res/Img/鸟类/雁形目/云石斑鸭.jpg',  habits: '以水生植物和昆虫为食。羽毛有云纹状斑。', distribution: '中国新疆西部偶见。', habitat: '浅水湖泊、沼泽。', status: '易危（VU）', population: '中国偶见', level: '国家二级保护动物' },
                    { name: '斑头秋沙鸭',   en: 'Mergellus albellus',         img: 'res/Img/鸟类/雁形目/斑头秋沙鸭.jpg',  habits: '潜水捕食小鱼和昆虫。雄鸟黑白分明，眼周有黑斑似熊猫。', distribution: '中国东部越冬。', habitat: '湖泊、水库、河口。', status: '无危（LC）', population: '数量稳定', level: '国家"三有"保护动物' },
                ]
            },
            // ── 鸮形目 ──
            {
                id: 'strigiformes',
                name: '鸮形目',
                animals: [
                    { name: '雕鸮',         en: 'Bubo bubo',                  img: 'res/Img/鸟类/鸮形目/雕鸮.jpg', habits: '夜行性猛禽。以啮齿类、鸟类、爬行类为食。世界最大猫头鹰之一，翼展可达1.8米。', distribution: '中国大部分地区。', habitat: '山地森林、悬崖、荒漠。', status: '近危（NT）', population: '数量减少', level: '国家二级保护动物' },
                    { name: '雪鸮',         en: 'Bubo scandiacus',            img: 'res/Img/鸟类/鸮形目/雪鸮.jpg',  habits: '昼行性猛禽。以旅鼠为主食。羽毛纯白，极耐寒。冬季偶见于中国东北。', distribution: '中国黑龙江、内蒙古东北部偶见。', habitat: '北极冻原、开阔草原。', status: '易危（VU）', population: '全球约28000只', level: '国家二级保护动物' },
                    { name: '褐林鸮',       en: 'Strix leptogrammica',        img: 'res/Img/鸟类/鸮形目/褐林鸮.jpg',  habits: '夜行性。以啮齿类、鸟类为食。栖息于密林深处。', distribution: '中国南方各省山区。', habitat: '亚热带常绿阔叶林。', status: '无危（LC）', population: '数量稳定', level: '国家二级保护动物' },
                    { name: '西红角鸮',     en: 'Otus scops',                 img: 'res/Img/鸟类/鸮形目/西红角鸮.jpg',  habits: '夜行性。以昆虫和小型脊椎动物为食。小型猫头鹰，体长约20厘米。', distribution: '中国新疆西部繁殖。', habitat: '开阔林地、果园。', status: '无危（LC）', population: '数量稳定', level: '国家二级保护动物' },
                    { name: '红角鸮',       en: 'Otus sunia',                 img: 'res/Img/鸟类/鸮形目/红角鸮.jpg',  habits: '夜行性。以昆虫为食。体长约19厘米，有耳羽簇。鸣声为单调"咕"声。', distribution: '中国东部广泛分布。', habitat: '阔叶林、混交林、城市公园。', status: '无危（LC）', population: '数量稳定', level: '国家二级保护动物' },
                    { name: '花头鸺鹠',     en: 'Glaucidium passerinum',      img: 'res/Img/鸟类/鸮形目/花头鸺鹠.jpg',  habits: '昼行性小型猫头鹰。以小鸟、啮齿类为食。体长仅16厘米。', distribution: '中国东北和西北的针叶林。', habitat: '寒温带针叶林。', status: '无危（LC）', population: '数量稳定', level: '国家二级保护动物' },
                    { name: '鬼鸮',         en: 'Aegolius funereus',          img: 'res/Img/鸟类/鸮形目/鬼鸮.jpg',  habits: '夜行性。以啮齿类为食。面部盘大而白，似鬼面。', distribution: '中国东北和新疆北部。', habitat: '北方针叶林。', status: '无危（LC）', population: '数量稳定', level: '国家二级保护动物' },
                ]
            },
            // ── 佛法僧目 ──
            {
                id: 'coraciiformes',
                name: '佛法僧目',
                animals: [
                    { name: '双角犀鸟',     en: 'Buceros bicornis',           img: 'res/Img/鸟类/佛法僧目/双角犀鸟.jpg',  habits: '以果实为主食，也吃昆虫和小型脊椎动物。雌鸟孵卵时被雄鸟用泥封于树洞中。', distribution: '中国云南南部及西藏东南部。', habitat: '热带雨林。', status: '易危（VU）', population: '极为稀少', level: '国家一级保护动物' },
                    { name: '冠斑犀鸟',     en: 'Anthracoceros albirostris',  img: 'res/Img/鸟类/佛法僧目/冠斑犀鸟.jpg',  habits: '以果实和昆虫为食。雄鸟将雌鸟封于树洞中直至雏鸟出飞。', distribution: '中国云南、广西南部。', habitat: '热带季雨林。', status: '近危（NT）', population: '数量稀少', level: '国家一级保护动物' },
                    { name: '赤须蜂虎',     en: 'Nyctyornis amictus',         img: 'res/Img/鸟类/佛法僧目/赤须蜂虎.jpg',  habits: '以蜂类、蜻蜓等飞虫为食。喉部红色，在土崖壁上掘洞筑巢。', distribution: '中国云南南部。', habitat: '热带雨林边缘、开阔林地。', status: '无危（LC）', population: '数量稀少', level: '国家"三有"保护动物' },
                    { name: '蓝须蜂虎',     en: 'Nyctyornis athertoni',       img: 'res/Img/鸟类/佛法僧目/蓝须蜂虎.jpg', habits: '以蜂类、甲虫为食。喉部蓝色，体型较大。', distribution: '中国云南、广西、海南。', habitat: '热带和亚热带森林。', status: '无危（LC）', population: '数量稀少', level: '国家"三有"保护动物' },
                    { name: '绿喉蜂虎',     en: 'Merops orientalis',          img: 'res/Img/鸟类/佛法僧目/绿喉蜂虎.jpg', habits: '以飞虫为食，善在空中捕食。全身绿色，喉部蓝绿。', distribution: '中国云南南部。', habitat: '开阔林地、农田。', status: '无危（LC）', population: '数量稳定', level: '国家"三有"保护动物' },
                    { name: '蓝喉蜂虎',     en: 'Merops viridis',             img: 'res/Img/鸟类/佛法僧目/蓝喉蜂虎.jpg',  habits: '以蜂类、蜻蜓为食。喉部蓝色，背部栗红。', distribution: '中国南方各省。', habitat: '开阔林地、河岸。', status: '无危（LC）', population: '数量较多', level: '国家"三有"保护动物' },
                ]
            },
            // ── 鹈形目 ──
            {
                id: 'pelecaniformes',
                name: '鹈形目',
                animals: [
                    { name: '白鹈鹕',       en: 'Pelecanus onocrotalus',      img: 'res/Img/鸟类/鹈形目/白鹈鹕.jpg',  habits: '群居，以鱼类为食。喉囊巨大，用于捞鱼。飞行和游泳能力均强。', distribution: '中国新疆、青海等地。', habitat: '大型湖泊、水库。', status: '近危（NT）', population: '数量稀少', level: '国家二级保护动物' },
                    { name: '斑嘴鹈鹕',     en: 'Pelecanus philippensis',     img: 'res/Img/鸟类/鹈形目/斑嘴鹈鹕.jpg',  habits: '以鱼类为主食。群体合作围捕鱼群。喉囊可容纳多达13升水。', distribution: '中国长江下游及以南沿海湿地。', habitat: '大型淡水湖泊、河口湿地。', status: '近危（NT）', population: '数量稀少', level: '国家二级保护动物' },
                    { name: '白腹鹭',       en: 'Ardea insignis',             img: 'res/Img/鸟类/鹈形目/白腹鹭.jpg',  habits: '大型鹭类。以鱼类、蛙类为食。单独活动于山间溪流。', distribution: '中国西藏东南部及云南西部。', habitat: '山区河流、溪流。', status: '极危（CR）', population: '不足250只（全球）', level: '国家一级保护动物' },
                    { name: '岩鹭',         en: 'Egretta sacra',              img: 'res/Img/鸟类/鹈形目/岩鹭.jpg',  habits: '以鱼类、蟹类为食。有白色和暗色两种色型。栖息于海岸礁石。', distribution: '中国东南沿海及海南、台湾。', habitat: '海岸礁石、潮间带。', status: '无危（LC）', population: '数量稀少', level: '国家二级保护动物' },
                    { name: '黄嘴白鹭',     en: 'Egretta eulophotes',         img: 'res/Img/鸟类/鹈形目/黄嘴白鹭.jpg',  habits: '以鱼类、虾类为食。全身白色，繁殖期有长饰羽。嘴黄色。', distribution: '中国东部沿海繁殖。', habitat: '沿海岛屿、湿地。', status: '易危（VU）', population: '数量下降', level: '国家一级保护动物' },
                    { name: '卷羽鹈鹕',     en: 'Pelecanus crispus',          img: 'res/Img/鸟类/鹈形目/卷羽鹈鹕.jpg',  habits: '以鱼类为食。头部有卷曲冠羽。体型最大的鹈鹕。', distribution: '中国东部沿海及大型湖泊越冬。', habitat: '大型湖泊、河口。', status: '近危（NT）', population: '数量稀少', level: '国家一级保护动物' },
                ]
            },
        ]
    },

    // ================================================================
    //  爬行类（爬行纲）8 目
    // ================================================================
    reptiles: {
        name: '爬行类',
        orders: [
            { id: 'crocodylia', 
                name: '鳄目',     
                animals: [
                { name: '扬子鳄', en: 'Alligator sinensis', img: 'res/Img/爬行类/鳄目/扬子鳄.jpg', habits: '穴居，夜间活动。以鱼、虾、蛙、水鸟为食。冬季在洞穴中冬眠。', distribution: '中国长江中下游流域，安徽、江苏、浙江局部。', habitat: '湖泊、池塘、沼泽等淡水湿地。', status: '极危（CR）', population: '约150只（野外）', level: '国家一级保护动物' },
                { name: '暹罗鳄', en: 'Crocodylus siamensis', img: 'res/Img/爬行类/鳄目/暹罗鳄.jpg', habits: '以鱼类、蛙类、小型哺乳动物为食。体长可达3–4米。', distribution: '曾分布于中国云南西双版纳，现已野外灭绝。', habitat: '淡水沼泽、河流。', status: '极危（CR）', population: '中国野外已灭绝', level: '国家一级保护动物' },
            ]},

            { id: 'testudines',
                name: '龟鳖目',   
                animals: [
                { name: '绿海龟',   en: 'Chelonia mydas', img: 'res/Img/爬行类/龟鳖目/绿海龟.jpg', habits: '以海草和藻类为主食，唯一植食性海龟。雌龟上岸产卵。', distribution: '全球热带亚热带海域；中国南海、东海、黄海。', habitat: '浅海珊瑚礁、海草床。', status: '濒危（EN）', population: '全球持续下降', level: '国家一级保护动物' },
                { name: '鼋',       en: 'Pelochelys cantorii', img: 'res/Img/爬行类/龟鳖目/鼋.jpg', habits: '淡水龟鳖中体型最大，体重可达100公斤。以鱼类、甲壳类为食。', distribution: '中国长江流域、云南、广西、广东的江河湖泊。', habitat: '大型河流、湖泊深水区。', status: '极危（CR）', population: '极为稀少', level: '国家一级保护动物' },
                { name: '缅甸陆龟', en: 'Indotestudo elongata', img: 'res/Img/爬行类/龟鳖目/缅甸陆龟.jpg', habits: '植食性，以草、果实、蘑菇为食。栖息于热带季雨林。', distribution: '中国云南西部及广西南部。', habitat: '热带和亚热带森林。', status: '濒危（EN）', population: '数量急剧下降', level: '国家一级保护动物' },
                { name: '玳瑁',     en: 'Eretmochelys imbricata', img: 'res/Img/爬行类/龟鳖目/玳瑁.jpg', habits: '以海绵为主食。喙似鹰嘴。背甲有美丽花纹，曾遭大量捕杀。', distribution: '全球热带海域；中国南海、东海。', habitat: '珊瑚礁、浅海。', status: '极危（CR）', population: '全球持续下降', level: '国家一级保护动物' },
                { name: '斑鳖',   en: 'Rafetus swinhoei', img: 'res/Img/爬行类/龟鳖目/斑鳖.jpg', habits: '世界上体型最大的淡水鳖，体重可达100公斤以上。以鱼类、螺类为食。', distribution: '曾分布于中国长江流域和云南红河流域。', habitat: '大型江河、湖泊深水区。', status: '极危（CR）', population: '全球已知仅存2–3只', level: '国家一级保护动物' },
                { name: '黑颈乌龟', en: 'Mauremys nigricans', img: 'res/Img/爬行类/龟鳖目/黑颈乌龟.jpg', habits: '杂食性。以昆虫、鱼虾、水生植物为食。颈部黑色具黄纹。', distribution: '中国广东、广西、海南。', habitat: '山间溪流、池塘。', status: '濒危（EN）', population: '极为稀少', level: '国家二级保护动物' },
            ]},

        ]
    },

    // ================================================================
    //  两栖类（两栖纲）8 目
    // ================================================================
    amphibians: {
        name: '两栖类',
        orders: [
            { id: 'urodela',        name: '有尾目',   animals: [
                { name: '大鲵',       en: 'Andrias davidianus', img: 'res/Img/两栖类/有尾目/大鲵.jpg', habits: '夜行性，肉食性。以蟹、鱼、虾、蛙、水生昆虫为食。叫声似婴儿啼哭，俗称"娃娃鱼"。', distribution: '中国长江、黄河及珠江中上游山溪中，17个省区有记录。', habitat: '海拔100–1200米的清澈山溪、暗河、溶洞。', status: '极危（CR）', population: '数量急剧下降', level: '国家二级保护动物' },
                { name: '镇海棘螈',   en: 'Echinotriton chinhaiensis', img: 'res/Img/两栖类/有尾目/镇海棘螈.jpg', habits: '陆栖为主，仅繁殖期入水。以蚯蚓、昆虫为食。体长10–15厘米。', distribution: '中国浙江宁波镇海区及邻近区域。', habitat: '低海拔丘陵林间洼地。', status: '极危（CR）', population: '不足300尾', level: '国家二级保护动物' },
                { name: '猫儿山小鲵', en: 'Hynobius maoershanensis', img: 'res/Img/两栖类/有尾目/猫儿山小鲵.jpg', habits: '以水生昆虫、蠕虫为食。仅分布于广西猫儿山高海拔沼泽。', distribution: '中国广西猫儿山。', habitat: '海拔1800米以上的高山沼泽。', status: '极危（CR）', population: '极为稀少', level: '国家一级保护动物' },
                { name: '辽宁爪鲵',   en: 'Onychodactylus zhaoermii', img: 'res/Img/两栖类/有尾目/辽宁爪鲵.jpg', habits: '以水生昆虫为食。终身保留爪，为原始特征。', distribution: '中国辽宁东部山区溪流。', habitat: '清澈的山涧溪流。', status: '濒危（EN）', population: '极为稀少', level: '国家二级保护动物' },
                { name: '吉林爪鲵',   en: 'Onychodactylus zhangyapingi', img: 'res/Img/两栖类/有尾目/吉林爪鲵.jpg', habits: '以水生昆虫为食。终身保留黑色角质爪。', distribution: '中国吉林长白山区。', habitat: '高山清澈溪流。', status: '濒危（EN）', population: '极为稀少', level: '国家二级保护动物' },
                { name: '安吉小鲵',   en: 'Hynobius amjiensis', img: 'res/Img/两栖类/有尾目/安吉小鲵.jpg', habits: '以昆虫、蠕虫为食。仅分布于浙江安吉龙王山。高山冷水物种。', distribution: '中国浙江安吉龙王山。', habitat: '海拔1300–1600米的高山沼泽湿地。', status: '极危（CR）', population: '不足300尾', level: '国家一级保护动物' },
            ]},
            { id: 'anura',           name: '无尾目',   animals: [
                { name: '虎纹蛙',     en: 'Hoplobatrachus rugulosus', img: 'res/Img/两栖类/无尾目/虎纹蛙.jpg', habits: '以昆虫、小型无脊椎动物为食。体型较大，体背有虎纹状斑纹。', distribution: '中国长江以南各省及台湾。', habitat: '稻田、池塘、水沟等静水水域。', status: '濒危（EN）', population: '数量大幅下降', level: '国家二级保护动物' },
                { name: '哀牢髭蟾',   en: 'Vibrissaphora ailaonica', img: 'res/Img/两栖类/无尾目/哀牢髭蟾.jpg', habits: '夜行性，以昆虫为食。雄性繁殖期上唇长出角质刺。中国特有物种。', distribution: '中国云南哀牢山。', habitat: '海拔2000–2500米的山涧溪流。', status: '濒危（EN）', population: '极为稀少', level: '国家二级保护动物' },
                { name: '凉北齿蟾',   en: 'Oreolalax liangbeiensis', img: 'res/Img/两栖类/无尾目/凉北齿蟾.jpg', habits: '以昆虫为食。栖息于高海拔山溪。为四川凉山特有种。', distribution: '中国四川凉山地区。', habitat: '海拔2500–3500米的山涧溪流。', status: '濒危（EN）', population: '极为稀少', level: '国家二级保护动物' },
                { name: '金顶齿突蟾', en: 'Scutiger chintingensis', img: 'res/Img/两栖类/无尾目/金顶齿突蟾.jpg', habits: '以昆虫为食。栖息于高海拔山溪。为四川峨眉山特有种。', distribution: '中国四川峨眉山金顶一带。', habitat: '海拔2700–3100米的高山溪流。', status: '濒危（EN）', population: '极为稀少', level: '国家二级保护动物' },
                { name: '九龙齿突蟾', en: 'Scutiger jiulongensis', img: 'res/Img/两栖类/无尾目/九龙齿突蟾.jpg', habits: '以昆虫为食。为四川九龙县特有种。', distribution: '中国四川甘孜九龙县。', habitat: '海拔3000–4000米的高山溪流。', status: '濒危（EN）', population: '极为稀少', level: '国家二级保护动物' },
            ]},
            { id: 'apoda',           name: '无足目',   animals: [
                { name: '版纳鱼螈', en: 'Ichthyophis bannanicus', img: 'res/Img/两栖类/无足目/版纳鱼螈.jpg', habits: '穴居，形似蚯蚓。以土壤中无脊椎动物为食。中国唯一无足目两栖动物。', distribution: '中国云南西双版纳、广西西南部。', habitat: '热带雨林潮湿土壤和落叶层中。', status: '濒危（EN）', population: '极为稀少', level: '国家二级保护动物' },
            ]},
          
        
        ]
    },

    // ================================================================
    //  鱼类（鱼纲）8 目
    // ================================================================
    fish: {
        name: '鱼类',
        orders: [
            { id: 'acipenseriformes',  name: '鲟形目', animals: [
                { name: '中华鲟', en: 'Acipenser sinensis', img: 'res/Img/鱼类/鲟形目/中华鲟.jpg', habits: '洄游性鱼类，在海洋中生长，成熟后溯江至金沙江产卵。以底栖无脊椎动物和小鱼为食。', distribution: '中国长江流域、东海、黄海。', habitat: '海洋与淡水交汇水域，繁殖需长江上游砾石滩。', status: '极危（CR）', population: '野外可能已功能性灭绝', level: '国家一级保护动物' },
                { name: '白鲟',   en: 'Psephurus gladius', img: 'res/Img/鱼类/鲟形目/白鲟.jpg', habits: '世界上最大淡水鱼类之一，体长可达7米。以鱼类为食。吻部极长呈剑状。', distribution: '历史上分布于中国长江干流及大型支流。', habitat: '大江大河深水区。', status: '已灭绝（EX）', population: '已于2022年宣布灭绝', level: '国家一级保护动物' },
                { name: '鳇', en: 'Huso dauricus', img: 'res/Img/鱼类/鲟形目/鳇.jpg', habits: '大型洄游鱼类，体长可达5.6米。以鱼类为食。寿命可达百年。', distribution: '中国黑龙江流域。', habitat: '大型江河深水区。', status: '极危（CR）', population: '数量急剧下降', level: '国家二级保护动物' },
            ]},
            { id: 'cypriniformes',     name: '鲤形目', animals: [
                { name: '胭脂鱼', en: 'Myxocyprinus asiaticus', img: 'res/Img/鱼类/鲤形目/胭脂鱼.jpg', habits: '以底栖无脊椎动物和有机碎屑为食。幼鱼体色鲜艳，有"亚洲美人鱼"之称。', distribution: '中国长江流域及闽江。', habitat: '江河中下游缓流和静水区。', status: '易危（VU）', population: '数量减少', level: '国家二级保护动物' },
                { name: '大理裂腹鱼', en: 'Schizothorax taliensis', img: 'res/Img/鱼类/鲤形目/大理裂腹鱼.jpg', habits: '以藻类和底栖无脊椎动物为食。云南洱海特有种。', distribution: '中国云南洱海（可能已野外灭绝）。', habitat: '高原淡水湖泊。', status: '极危（CR）', population: '可能已野外灭绝', level: '国家二级保护动物' },
                { name: '唐鱼',   en: 'Tanichthys albonubes', img: 'res/Img/鱼类/鲤形目/唐鱼.jpg', habits: '小型淡水观赏鱼，体长约4厘米。以浮游生物和藻类为食。', distribution: '原产中国广东白云山。野外已极罕见。', habitat: '山间清澈溪流。', status: '极危（CR）', population: '野外可能已灭绝', level: '国家二级保护动物' },
            ]},
            { id: 'anguilliformes',    name: '鳗鲡目', animals: [
                { name: '花鳗鲡', en: 'Anguilla marmorata', img: 'res/Img/鱼类/鳗鲡目/花鳗鲡.jpg', habits: '降海洄游鱼类，在海洋中繁殖，淡水河流中生长。体长可达2米。', distribution: '中国长江以南各水系。', habitat: '江河、溪流的石缝和洞穴中。', status: '濒危（EN）', population: '数量大幅减少', level: '国家二级保护动物' },
            ]},
            { id: 'salmoniformes',     name: '鲑形目', animals: [
                { name: '哲罗鲑',       en: 'Hucho taimen', img: 'res/Img/鱼类/鲑形目/哲罗鲑.jpg', habits: '凶猛肉食性鱼类，以鱼类、蛙类为食。体长可达2米，最大鲑科鱼类。', distribution: '中国黑龙江、图们江流域及新疆额尔齐斯河。', habitat: '冷水性江河、湖泊。', status: '濒危（EN）', population: '数量锐减', level: '国家二级保护动物' },
                { name: '马苏大马哈鱼',   en: 'Oncorhynchus masou', img: 'res/Img/鱼类/鲑形目/马苏大马哈鱼.jpg', habits: '冷水性鱼类，以水生昆虫和小鱼为食。秦岭特有种。', distribution: '中国陕西秦岭山区清澈溪流。', habitat: '海拔1000–2000米的山涧溪流。', status: '濒危（EN）', population: '数量稀少', level: '国家二级保护动物' },
                { name: '北鲑',         en: 'Stenodus leucichthys', img: 'res/Img/鱼类/鲑形目/北鲑.jpg', habits: '洄游性白鲑鱼类。以小鱼为食。中国仅分布于新疆额尔齐斯河。', distribution: '中国新疆额尔齐斯河流域。', habitat: '冷水性河流。', status: '极危（CR）', population: '极为稀少', level: '国家二级保护动物' },
            ]},
            { id: 'perciformes',       name: '鲈形目', animals: [
                { name: '松江鲈',   en: 'Trachidermus fasciatus', img: 'res/Img/鱼类/鲈形目/松江鲈.jpg', habits: '降海洄游鱼类，以小鱼、虾为食。体长仅约15厘米。历史上为"四大名鱼"之一。', distribution: '中国黄海、渤海沿岸及入海河流。', habitat: '近海及河口咸淡水交汇处。', status: '濒危（EN）', population: '数量极少', level: '国家二级保护动物' },
                { name: '波纹唇鱼', en: 'Cheilinus undulatus', img: 'res/Img/鱼类/鲈形目/波纹唇鱼.jpg', habits: '大型珊瑚礁鱼类，以软体动物、甲壳类为食。体长可达2米。俗称苏眉鱼。', distribution: '中国南海珊瑚礁海域。', habitat: '热带珊瑚礁。', status: '濒危（EN）', population: '数量急剧下降', level: '国家二级保护动物' },
                { name: '黄唇鱼',   en: 'Bahaba taipingensis', img: 'res/Img/鱼类/鲈形目/黄唇鱼.jpg', habits: '大型近海鱼类，体长可达2米。以虾、蟹、小鱼为食。鳔极为珍贵。', distribution: '中国南海及东海南部。', habitat: '近海泥沙底质水域。', status: '极危（CR）', population: '极为稀少', level: '国家一级保护动物' },
            ]},
            { id: 'siluriformes',      name: '鲇形目', animals: [
                { name: '长丝鱼芒', en: 'Pangasius sanitwongsei', img: 'res/Img/鱼类/鲇形目/长丝鱼芒.jpg', habits: '大型淡水鱼类，以鱼类和甲壳类为食。体长可达3米。', distribution: '中国云南澜沧江流域。', habitat: '大型河流深水区。', status: '极危（CR）', population: '极为稀少', level: '未列入' },
            ]},
           
        ]
    },

    // ================================================================
    //  昆虫类（昆虫纲）8 目
    // ================================================================
    insects: {
        name: '昆虫类',
        orders: [
            { id: 'lepidoptera',    name: '鳞翅目', animals: [
                { name: '金斑喙凤蝶', en: 'Teinopalpus aureus', img: 'res/Img/昆虫类/鳞翅目/金斑喙凤蝶.jpg', habits: '成虫4–9月活动，喜在树冠层飞翔。幼虫以木兰科植物为食。', distribution: '中国福建、广东、广西、海南、云南；越南、老挝。', habitat: '海拔800–2000米的亚热带常绿阔叶林。', status: '濒危（EN）', population: '极为稀少', level: '国家一级保护动物' },
                { name: '中华虎凤蝶', en: 'Luehdorfia chinensis', img: 'res/Img/昆虫类/鳞翅目/中华虎凤蝶.jpg', habits: '春季羽化，一年一代。幼虫以细辛属植物为食。翅面有虎纹状斑纹。', distribution: '中国长江中下游及秦岭山区。', habitat: '低山丘陵阔叶林缘。', status: '濒危（EN）', population: '极为稀少', level: '国家二级保护动物' },
                { name: '裳凤蝶',     en: 'Troides helena', img: 'res/Img/昆虫类/鳞翅目/裳凤蝶.jpg', habits: '大型凤蝶，幼虫以马兜铃为食。雄蝶后翅金黄，飞行缓慢优美。', distribution: '中国云南、广西、广东、海南。', habitat: '热带雨林边缘。', status: '近危（NT）', population: '数量下降', level: '国家二级保护动物' },
                { name: '金裳凤蝶',   en: 'Troides aeacus', img: 'res/Img/昆虫类/鳞翅目/金裳凤蝶.jpg', habits: '中国最大蝴蝶之一，翼展可达15厘米。幼虫以马兜铃为食。', distribution: '中国云南、广西、海南。', habitat: '热带和亚热带森林。', status: '近危（NT）', population: '数量下降', level: '国家二级保护动物' },
            ]},
            { id: 'coleoptera',     name: '鞘翅目', animals: [
                { name: '阳彩臂金龟', en: 'Cheirotonus gestroi', img: 'res/Img/昆虫类/鞘翅目/阳彩臂金龟.jpg', habits: '以树液和腐烂果实为食。雄性前足极长，体色有金属光泽，体长可达8厘米。', distribution: '中国云南、广西、海南等热带地区。', habitat: '热带雨林。', status: '濒危（EN）', population: '极为稀少', level: '国家二级保护动物' },
                { name: '拉步甲',     en: 'Carabus lafossei', img: 'res/Img/昆虫类/鞘翅目/拉步甲.jpg', habits: '捕食性甲虫，以蜗牛、蛞蝓等软体动物为食。体色金属绿与铜色相间。', distribution: '中国长江以南各省。', habitat: '森林、灌丛。', status: '近危（NT）', population: '数量减少', level: '国家二级保护动物' },
                { name: '硕步甲',     en: 'Carabus davidi', img: 'res/Img/昆虫类/鞘翅目/硕步甲.jpg', habits: '大型捕食性步甲，以蜗牛、昆虫幼虫为食。体长可达6厘米。', distribution: '中国华东、华中地区。', habitat: '山地森林。', status: '近危（NT）', population: '极为稀少', level: '国家二级保护动物' },
            ]},
            { id: 'odonata',        name: '蜻蜓目', animals: [
                { name: '扭尾曦春蜓',   en: 'Heliogomphus retroflexus', img: 'res/Img/昆虫类/蜻蜓目/扭尾曦春蜓.jpg', habits: '以小型飞行昆虫为食。幼虫水生，对水质要求极高。', distribution: '中国北方山区清澈溪流。', habitat: '洁净的山涧溪流。', status: '近危（NT）', population: '极为稀少', level: '国家二级保护动物' },
                { name: '棘角蛇纹春蜓', en: 'Ophiogomphus spinicornis', img: 'res/Img/昆虫类/蜻蜓目/棘角蛇纹春蜓.jpg', habits: '成虫在溪流上空巡飞捕食。幼虫栖息于沙质溪底。', distribution: '中国福建、广东、广西山区。', habitat: '清澈的山间溪流。', status: '易危（VU）', population: '极为稀少', level: '国家二级保护动物' },
            ]},
     
          
        ]
    },

    // ================================================================
    //  其他（无脊椎动物等）8 目
    // ================================================================
    otherInvertebrates: {
        name: '其他',
        orders: [
            { id: 'decapoda',           name: '十足目',       animals: [
                { name: '锦绣龙虾', en: 'Panulirus ornatus', img: 'res/Img/其他/十足目/锦绣龙虾.jpg', habits: '洄游性甲壳动物，河口半咸水繁殖，淡水河流中生长。螯足有绒毛。', distribution: '中国东部沿海各河口及通海河流。', habitat: '江河、湖泊的泥岸和草丛中。', status: '未评估', population: '养殖量大，野外减少', level: '未列入' },
            ]},
            { id: 'araneae',            name: '蜘蛛目',       animals: [
                { name: '海南捕鸟蛛', en: 'Haplopelma hainanum', img: 'res/Img/其他/蜘蛛目/海南捕鸟蛛.jpg', habits: '穴居，以昆虫和小型脊椎动物为食。体长可达20厘米。', distribution: '中国海南岛。', habitat: '热带雨林地面洞穴。', status: '濒危（EN）', population: '数量稀少', level: '未列入' },
            ]},
           
         
        ]
    },
};