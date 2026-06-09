const DEFAULT_PRODUCTS = [
  { id: 1, name: 'Elden Ring', category: 'RPG', platform: 'PC', price: 899, stock: 15, desc: 'Açık dünya aksiyon RPG oyunu.', image: '' },
  { id: 2, name: 'FIFA 25', category: 'Spor', platform: 'PlayStation', price: 1299, stock: 8, desc: 'En gerçekçi futbol simülasyonu.', image: '' },
  { id: 3, name: 'Cyberpunk 2077', category: 'Aksiyon', platform: 'PC', price: 599, stock: 20, desc: 'Distopik gelecekte geçen açık dünya oyunu.', image: '' },
  { id: 4, name: 'Civilization VII', category: 'Strateji', platform: 'PC', price: 1099, stock: 5, desc: 'Turn-based medeniyet kurma stratejisi.', image: '' },
  { id: 5, name: 'Hollow Knight', category: 'Macera', platform: 'Nintendo Switch', price: 249, stock: 30, desc: 'Metroidvania türünde indie klasiği.', image: '' },
  { id: 6, name: 'Silent Hill 2', category: 'Korku', platform: 'PlayStation', price: 999, stock: 12, desc: 'Korku türünün yeniden doğuşu.', image: '' },
];

const CATEGORY_ICONS = {
  'Aksiyon': '⚔️', 'RPG': '🧙', 'Strateji': '♟️', 'Spor': '⚽',
  'Macera': '🗺️', 'Korku': '👻', 'Yarış': '🏎️', 'Bulmaca': '🧩'
};

let activeFilter = 'Tümü';
let activeCatalogFilter = 'Tümü';

function getProducts() {
  const stored = localStorage.getItem('ps_products');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('ps_products', JSON.stringify(DEFAULT_PRODUCTS));
  return DEFAULT_PRODUCTS;
}

function saveProducts(products) {
  localStorage.setItem('ps_products', JSON.stringify(products));
}

function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('themeIcon').className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
  localStorage.setItem('ps_theme', isDark ? 'light' : 'dark');
}

function loadTheme() {
  const saved = localStorage.getItem('ps_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  document.getElementById('themeIcon').className = saved === 'dark' ? 'bi bi-moon-stars-fill' : 'bi bi-sun-fill';
}

function showSection(name) {
  ['store', 'catalog', 'admin', 'auth'].forEach(s => {
    document.getElementById('section-' + s).classList.add('d-none');
  });
  document.getElementById('section-' + name).classList.remove('d-none');

  if (name === 'store') renderStore();
  if (name === 'catalog') renderCatalog();
  if (name === 'admin') renderAdmin();
  if (name === 'auth') showAuthSection();
}

function getCategories() {
  const products = getProducts();
  const cats = [...new Set(products.map(p => p.category))];
  return ['Tümü', ...cats];
}

function buildFilterBar(containerId, active, onClickFn) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  getCategories().forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-chip' + (cat === active ? ' active' : '');
    btn.textContent = cat;
    btn.onclick = () => onClickFn(cat);
    container.appendChild(btn);
  });
}

function renderStore() {
  buildFilterBar('filterBarStore', activeFilter, (cat) => {
    activeFilter = cat;
    renderStore();
  });

  const search = document.getElementById('searchInput').value.toLowerCase();
  let products = getProducts();

  if (activeFilter !== 'Tümü') products = products.filter(p => p.category === activeFilter);
  if (search) products = products.filter(p => p.name.toLowerCase().includes(search) || p.category.toLowerCase().includes(search));

  const grid = document.getElementById('productGrid');
  const noResults = document.getElementById('noResults');

  if (products.length === 0) {
    grid.innerHTML = '';
    noResults.classList.remove('d-none');
    return;
  }

  noResults.classList.add('d-none');
  grid.innerHTML = products.map(p => `
    <div class="col-6 col-md-4 col-lg-3 col-xl-2">
      <div class="product-card">
        ${p.image
          ? `<img src="${p.image}" class="product-img" alt="${p.name}" onerror="this.style.display='none'" />`
          : `<div class="product-img-placeholder">${CATEGORY_ICONS[p.category] || '🎮'}</div>`
        }
        <div class="product-body">
          <div class="product-category">${p.category}</div>
          <div class="product-name" title="${p.name}">${p.name}</div>
          <div class="product-platform"><i class="bi bi-display me-1"></i>${p.platform}</div>
          <span class="stock-badge ${p.stock > 10 ? 'in-stock' : p.stock > 0 ? 'low-stock' : 'no-stock'}">
            ${p.stock > 0 ? p.stock + ' adet' : 'Tükendi'}
          </span>
        </div>
        <div class="product-footer">
          <span class="product-price">₺${p.price.toLocaleString('tr-TR')}</span>
          <button class="buy-btn" ${p.stock === 0 ? 'disabled' : ''} onclick="buyProduct(${p.id})">
            ${p.stock === 0 ? 'Tükendi' : 'Satın Al'}
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderCatalog() {
  buildFilterBar('filterBarCatalog', activeCatalogFilter, (cat) => {
    activeCatalogFilter = cat;
    renderCatalog();
  });

  let products = getProducts();
  if (activeCatalogFilter !== 'Tümü') products = products.filter(p => p.category === activeCatalogFilter);

  const search = document.getElementById('searchInput').value.toLowerCase();
  if (search) products = products.filter(p => p.name.toLowerCase().includes(search));

  document.getElementById('catalogBody').innerHTML = products.map(p => `
    <tr>
      <td><strong>${p.name}</strong><br><small class="text-muted">${p.desc.substring(0, 50)}...</small></td>
      <td><span class="stock-badge in-stock">${p.category}</span></td>
      <td>${p.platform}</td>
      <td class="fw-bold" style="color:var(--accent)">₺${p.price.toLocaleString('tr-TR')}</td>
      <td>
        <span class="stock-badge ${p.stock > 10 ? 'in-stock' : p.stock > 0 ? 'low-stock' : 'no-stock'}">
          ${p.stock > 0 ? p.stock : 'Tükendi'}
        </span>
      </td>
      <td>
        <button class="delete-btn" onclick="deleteProduct(${p.id})" title="Sil">
          <i class="bi bi-trash3"></i>
        </button>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="6" class="text-center py-4" style="color:var(--text2)">Ürün bulunamadı.</td></tr>';
}

function renderAdmin() {
  const products = getProducts();
  document.getElementById('productCount').textContent = products.length;

  document.getElementById('adminList').innerHTML = products.map(p => `
    <div class="admin-item">
      <div class="admin-item-info">
        <div class="admin-item-name">${CATEGORY_ICONS[p.category] || '🎮'} ${p.name}</div>
        <div class="admin-item-meta">${p.category} · ${p.platform} · ₺${p.price.toLocaleString('tr-TR')} · Stok: ${p.stock}</div>
      </div>
      <button class="delete-btn" onclick="deleteProduct(${p.id})" title="Sil">
        <i class="bi bi-trash3"></i>
      </button>
    </div>
  `).join('') || '<p style="color:var(--text2);text-align:center;padding:2rem">Henüz ürün yok.</p>';
}

function addProduct() {
  const name = document.getElementById('pName').value.trim();
  const category = document.getElementById('pCategory').value;
  const platform = document.getElementById('pPlatform').value;
  const price = parseFloat(document.getElementById('pPrice').value);
  const stock = parseInt(document.getElementById('pStock').value);
  const desc = document.getElementById('pDesc').value.trim();
  const image = document.getElementById('pImage').value.trim();
  const alertEl = document.getElementById('addAlert');

  if (!name || !category || !platform || isNaN(price) || isNaN(stock)) {
    showAlert(alertEl, 'error', 'Lütfen zorunlu alanları doldur.');
    return;
  }

  const products = getProducts();
  const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

  products.push({ id: newId, name, category, platform, price, stock, desc: desc || 'Açıklama yok.', image });
  saveProducts(products);

  ['pName', 'pCategory', 'pPlatform', 'pPrice', 'pStock', 'pDesc', 'pImage'].forEach(id => {
    document.getElementById(id).value = '';
  });

  showAlert(alertEl, 'success', `"${name}" başarıyla eklendi!`);
  renderAdmin();
}

function deleteProduct(id) {
  const products = getProducts().filter(p => p.id !== id);
  saveProducts(products);
  renderAdmin();
  renderCatalog();
}

function buyProduct(id) {
  const products = getProducts();
  const p = products.find(p => p.id === id);
  if (!p || p.stock === 0) return;
  p.stock -= 1;
  saveProducts(products);
  renderStore();
}

function filterProducts() {
  const current = document.querySelector('#section-store:not(.d-none)') ? 'store' :
                  document.querySelector('#section-catalog:not(.d-none)') ? 'catalog' : null;
  if (current === 'store') renderStore();
  if (current === 'catalog') renderCatalog();
}

document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  updateAuthUI();
  renderStore();
});
