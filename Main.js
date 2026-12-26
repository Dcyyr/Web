/* ============================================================
   数据模型标识符（与 AnimalTaxonomy.js 一致，均为自解释命名）：
     mammals              兽类
     birds                鸟类
     reptiles             爬行类
     amphibians           两栖类
     fish                 鱼类
     insects              昆虫类
     otherInvertebrates   其他无脊椎动物
   ============================================================ */
let currentCategory = 'mammals';
let currentOrderId = null;

/* ===== 渲染目筛选栏 ===== */
function renderOrders(categoryKey) {
    const orderBar = document.getElementById('wildlife-order-bar');
    const category = animalTaxonomy[categoryKey];

    if (!category || !category.orders || category.orders.length === 0) {
        orderBar.innerHTML = '';
        orderBar.style.display = 'none';
        return;
    }

    orderBar.style.display = 'flex';

    const allActive = currentOrderId === null ? 'wildlife-order-tag--active' : '';
    let html = `<button class="wildlife-order-tag ${allActive}" data-order="all" onclick="filterOrders('all')">全部</button>`;

    category.orders.forEach(order => {
        const activeClass = currentOrderId === order.id ? 'wildlife-order-tag--active' : '';
        html += `<button class="wildlife-order-tag ${activeClass}" data-order="${order.id}" onclick="filterOrders('${order.id}')">${order.name}</button>`;
    });

    orderBar.innerHTML = html;
}


/* ===== 渲染动物卡片 ===== */
function renderAnimals() {
    const grid = document.getElementById('wildlife-grid');
    const category = animalTaxonomy[currentCategory];
    if (!category) { grid.innerHTML = ''; return; }

    let allAnimals = [];

    if (currentOrderId === null) {
        category.orders.forEach(order => {
            allAnimals = allAnimals.concat(order.animals);
        });
    } else {
        const order = category.orders.find(o => o.id === currentOrderId);
        if (order) {
            allAnimals = order.animals;
        }
    }

    grid.innerHTML = allAnimals.map((a, i) => `
        <article class="wildlife-card"
                 style="animation: cardIn 0.5s ${i * 0.07}s both"
                 onclick="openAnimalDetail('${a.name.replace(/'/g, "\\'")}')">
            <div class="wildlife-card-img-wrap">
                <img src="${a.img}" alt="${a.name}"
                     class="wildlife-card-img"
                     loading="lazy"
                     onerror="this.src='res/Img/1.jpg'">
                <div class="wildlife-card-overlay">
                    <div>
                        <h4 class="wildlife-card-name">${a.name}</h4>
                        <span class="wildlife-card-en">${a.en}</span>
                    </div>
                </div>
                <div class="wildlife-card-zoom">
                    <i class="fa-solid fa-magnifying-glass-plus"></i>
                </div>
            </div>
        </article>
    `).join('');
}

/* ===== 筛选类群（点击兽类/鸟类等） ===== */
function filterCategories(cat) {
    currentCategory = cat;
    currentOrderId = null;

    document.querySelectorAll('#wildlife-filter-bar .wildlife-filter-tag').forEach(btn => {
        btn.classList.toggle('wildlife-filter-tag--active', btn.dataset.filter === cat);
    });

    renderOrders(cat);
    renderAnimals();
}

/* ===== 筛选目（点击灵长目/食肉目等） ===== */
function filterOrders(orderId) {
    currentOrderId = orderId === 'all' ? null : orderId;
    
    document.querySelectorAll('#wildlife-order-bar .wildlife-order-tag').forEach(btn => {
        const isActive = (orderId === 'all' && btn.dataset.order === 'all')
                      || (btn.dataset.order === orderId);
        btn.classList.toggle('wildlife-order-tag--active', isActive);
    });

    renderAnimals();
}

/* ===== 动物详情弹窗 ===== */
function openAnimalDetail(name) {
    let animal = null;
    const categoryKeys = Object.keys(animalTaxonomy);
    for (const catKey of categoryKeys) {
        const orders = animalTaxonomy[catKey].orders;
        for (const order of orders) {
            const found = order.animals.find(a => a.name === name);
            if (found) { animal = found; break; }
        }
        if (animal) break;
    }
    if (!animal) return;

    const detailImg = document.getElementById('detail-image');
    detailImg.src = animal.img;
    detailImg.alt = animal.name;
    detailImg.onerror = function () { this.src = 'res/Img/1.jpg'; };

    document.getElementById('detail-title').innerHTML = `
        <h3>${animal.name}</h3>
        <p>${animal.en}</p>
    `;

    const levelColor = animal.level.includes('一级')
        ? 'bg-red-100 text-red-700'
        : animal.level.includes('二级')
            ? 'bg-amber-100 text-amber-700'
            : 'bg-gray-100 text-gray-600';
    const statusColor = animal.status.includes('极危')
        ? 'bg-red-50 text-red-600 border-red-200'
        : animal.status.includes('濒危')
            ? 'bg-orange-50 text-orange-600 border-orange-200'
            : animal.status.includes('易危')
                ? 'bg-yellow-50 text-yellow-600 border-yellow-200'
                : 'bg-green-50 text-green-600 border-green-200';

    document.getElementById('detail-badges').innerHTML = `
        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${levelColor}">
            <i class="fa-solid fa-shield-halved"></i>${animal.level}
        </span>
        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${statusColor}">
            ${animal.status}
        </span>
    `;

    document.getElementById('detail-habits').textContent       = animal.habits;
    document.getElementById('detail-distribution').textContent = animal.distribution;
    document.getElementById('detail-habitat').textContent      = animal.habitat;
    document.getElementById('detail-population').textContent   = animal.population;

    document.getElementById('detail-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAnimalDetail(event) {
    if (event && event.target !== event.currentTarget) return;
    document.getElementById('detail-overlay').classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        const overlay = document.getElementById('detail-overlay');
        if (overlay && overlay.classList.contains('active')) {
            closeAnimalDetail();
        }
    }
});

/* ===== Tab 切换（工作方式） ===== */
function switchTab(tab) {
    document.querySelectorAll('.how-tab').forEach(btn => {
        btn.classList.toggle('how-tab--active', btn.dataset.tab === tab);
    });
    document.getElementById('tab-client').classList.toggle('how-grid--hidden', tab !== 'client');
    document.getElementById('tab-designer').classList.toggle('how-grid--hidden', tab !== 'designer');
}

/* ===== 导航栏滚动效果 ===== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, { passive: true });

/* ===== 滚动显示动画 ===== */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
});

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ===== 平滑滚动 ===== */
function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/* ===== Toast 提示 ===== */
let toastTimer = null;

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.style.opacity = '1';
    toast.style.transform = 'translate(-50%, 0)';
    toast.style.pointerEvents = 'auto';

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translate(-50%, 16px)';
        toast.style.pointerEvents = 'none';
    }, 2500);
}

/* ===== 通用按钮交互 ===== */
document.querySelectorAll('button').forEach(btn => {
    if (btn.hasAttribute('onclick')) return;

    btn.addEventListener('click', function () {
        const text = this.textContent.trim();

        if (/注册|申请|发布|开始/.test(text)) {
            showToast('功能即将上线，敬请期待');
        } else if (text.includes('登录')) {
            showToast('登录页面开发中');
        } else if (text.includes('了解更多') || text.includes('支持我们')) {
            scrollToSection('about');
        }
    });
});

/* ===== 初始化 ===== */
currentCategory = 'mammals';
currentOrderId = null;
renderOrders('mammals');
renderAnimals();