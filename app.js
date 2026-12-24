// Данные каталогов (пока заглушки, потом заменим на ваши товары)
const catalogs = {
    orthonica: {
        title: "Каталог Ортоника",
        products: [
            { id: 1, name: "Ортез на коленный сустав ORT-402", article: "ORT-402", price: 850, stock: 1450, image: "", description: "Жёсткий ортез для фиксации коленного сустава." },
            { id: 2, name: "Бандаж голеностопный ORT-118", article: "ORT-118", price: 420, stock: 50, image: "", description: "Компрессионный бандаж на голеностоп." },
            { id: 3, name: "Корсет пояснично-крестцовый ORT-509", article: "ORT-509", price: 1250, stock: 15, image: "", description: "Ортопедический корсет для поясницы." }
        ]
    },
    catalog2: { title: "Каталог 2", products: [] },
    catalog3: { title: "Каталог 3", products: [] }
};

let currentCatalog = null;
let cart = [];

// Показ экрана
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + id)?.classList.add('active');
}

// Открыть каталог
function openCatalog(key) {
    if (!catalogs[key]) {
        showScreen('home');
        return;
    }
    currentCatalog = key;
    const cat = catalogs[key];
    document.getElementById('catalog-title').textContent = cat.title;
    const list = document.getElementById('catalog-list');
    list.innerHTML = '';

    if (!cat.products.length) {
        list.innerHTML = '<p>Товары пока не добавлены.</p>';
        showScreen('catalog');
        return;
    }

    cat.products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => openProduct(p.id);
        card.innerHTML = `
      <img src="${p.image || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23e8eef2%22/%3E%3C/svg%3E'}" alt="">
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-article">Арт. ${p.article}</div>
        <div class="product-stock">В наличии: ${p.stock} шт.</div>
        <div class="product-price">${p.price} ₽ / шт.</div>
      </div>
    `;
        list.appendChild(card);
    });

    showScreen('catalog');
}

// Открыть товар
function openProduct(id) {
    const cat = catalogs[currentCatalog];
    if (!cat) return;
    const p = cat.products.find(x => x.id === id);
    if (!p) return;

    const content = document.getElementById('product-content');
    content.innerHTML = `
    <img src="${p.image || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23e8eef2%22/%3E%3C/svg%3E'}" alt="">
    <div class="product-article">Арт. ${p.article} · В наличии: ${p.stock} шт.</div>
    <h2>${p.name}</h2>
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
    cart.push(p);
    alert(`«${p.name}» добавлен в заказ. Всего позиций: ${cart.length}`);
}

// Запуск при открытии
window.addEventListener('load', () => {
    const user = window.WebApp?.initDataUnsafe?.user;
    const el = document.getElementById('greeting');
    if (user) {
        el.textContent = `Здравствуйте, ${user.first_name}!`;
    } else {
        el.textContent = 'Добро пожаловать в магазин «Ортоника»!';
    }

    // Читаем start_param из deep link и переключаем экран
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
    // Если start_param пустой или неизвестный — остаёмся на главном экране
});
