let currentCatalog = null;
let cart = [];
let searchQuery = '';

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + id)?.classList.add('active');
}

function openCatalog(key) {
    if (!catalogs[key]) { showScreen('home'); return; }
    currentCatalog = key;
    searchQuery = '';

    const searchInput = document.getElementById('catalog-search');
    if (searchInput) searchInput.value = '';

    renderCatalog();
    showScreen('catalog');
}

function renderCatalog() {
    const cat = catalogs[currentCatalog];
    document.getElementById('catalog-title').textContent = cat.title;
    const list = document.getElementById('catalog-list');
    list.innerHTML = '';

    const query = searchQuery.trim().toLowerCase();
    const products = cat.products.filter(p => {
        if (!query) return true;
        return p.name.toLowerCase().includes(query) ||
            p.article.toLowerCase().includes(query);
    });

    if (!products.length) {
        list.innerHTML = '<p>Товары пока не добавлены.</p>';
        return;
    }

    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => openProduct(p.id);
        card.innerHTML = `
            <img src="${p.image || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23e8eef2%22/%3E%3C/svg%3E'}" alt="">
            <div class="product-info">
                <div class="product-name">${p.name}</div>
                <div class="product-article">Арт. ${p.article}</div>
                <div class="product-price">${p.price} ₽ / шт.</div>
            </div>
        `;
        list.appendChild(card);
    });
}

function filterCatalog() {
    const searchInput = document.getElementById('catalog-search');
    searchQuery = searchInput ? searchInput.value : '';
    renderCatalog();
}

function openProduct(id) {
    const cat = catalogs[currentCatalog];
    if (!cat) return;
    const p = cat.products.find(x => x.id === id);
    if (!p) return;

    const variantsHtml = p.variants && p.variants.length
        ? `<label for="size-select">Размер:</label>
           <select id="size-select" class="size-select">
             ${p.variants.map(v => `<option value="${v}">${v}</option>`).join('')}
           </select>`
        : '';

    const content = document.getElementById('product-content');
    content.innerHTML = `
        <img src="${p.image || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23e8eef2%22/%3E%3C/svg%3E'}" alt="">
        <div class="product-article">Арт. ${p.article}</div>
        <h2>${p.name}</h2>
        ${variantsHtml}
        <div class="product-price-big">Цена: ${p.price} ₽ / шт.</div>
        <div class="product-desc">${p.description || 'Описание отсутствует.'}</div>
        <button class="btn-order" onclick="addToOrder(${p.id})">Добавить в заказ</button>
    `;
    showScreen('product');
}

function backToCatalog() {
    openCatalog(currentCatalog);
}

function addToOrder(id) {
    const p = catalogs[currentCatalog].products.find(x => x.id === id);
    if (!p) return;
    const select = document.getElementById('size-select');
    const size = select ? select.value : '';
    cart.push({ ...p, selectedSize: size });
    alert(`«${p.name}» (${size}) добавлен в заказ. Всего позиций: ${cart.length}`);
}

window.addEventListener('load', () => {
    const user = window.WebApp?.initDataUnsafe?.user;
    const el = document.getElementById('greeting');
    if (user) {
        el.textContent = `Здравствуйте, ${user.first_name}!`;
    } else {
        el.textContent = 'Добро пожаловать в мини-приложение «ИТЕС»!';
    }

    const startParam = window.WebApp?.initDataUnsafe?.start_param;
    if (startParam === 'news') {
        showScreen('news');
    } else if (startParam === 'catalog_orthonica') {
        openCatalog('orthonica');
    } else if (startParam === 'catalog2') {
        openCatalog('catalog2');
    } else if (startParam === 'catalog3') {
        openCatalog('catalog3');
    }
});
