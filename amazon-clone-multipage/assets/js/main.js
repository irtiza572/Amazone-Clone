
/* ShopLite - Main JS (minimal Bootstrap + vanilla JS)
 * - Products & categories
 * - Search
 * - Cart with LocalStorage
 * - Order form validation and confirmation
 */

// ---------- Product Data (6 per category; 18 total) ----------
const PRODUCTS = [
  // Electronics (6)
  {id: 101, name: 'Smartphone A12', price: 28999, category: 'Electronics', img: 'https://img.global.news.samsung.com/in/wp-content/uploads/2021/02/KV.jpg', rating: 4.3},
  {id: 102, name: 'Wireless Headphones Pro', price: 8999, category: 'Electronics', img: 'https://video-play.daraz.pk/cover/4144175.jpg', rating: 4.2},
  {id: 103, name: 'LED Monitor 24"', price: 25999, category: 'Electronics', img: 'https://static3.webx.pk/files/509/Images/viewsonic-omni-24-inch-165hz-ips-full-hd-1920x1080-pixels-ga-509-2062099-290424111020448.png', rating: 4.5},
  {id: 104, name: 'Bluetooth Speaker Mini', price: 4599, category: 'Electronics', img: 'https://www.buykarlo.pk/wp-content/uploads/2021/04/Jbl-Mini-Boost-Series-1-Bluetooth-Speaker1.jpg', rating: 4.1},
  {id: 105, name: 'Laptop Backpack', price: 3999, category: 'Electronics', img: 'https://m.media-amazon.com/images/I/518AwNSnH4L.jpg', rating: 4.0},
  {id: 106, name: 'USB-C Charger 45W', price: 2499, category: 'Electronics', img: 'https://www.gracedigital.pk/wp-content/uploads/2024/04/samsung-usb-c-45w-pd-adapter-chargers-grace-digital.webp', rating: 4.4},
  // Kitchen (6)
  {id: 201, name: 'Blender Pro 700W', price: 7499, category: 'Kitchen', img: 'https://i.ebayimg.com/images/g/-DIAAOSwleNnB9qW/s-l1200.jpg', rating: 4.0},
  {id: 202, name: 'Non-stick Pan Set (3pcs)', price: 11999, category: 'Kitchen', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfcsVMrYHp3R97tCmXPl2DkGj8XXfRIZvAng&s', rating: 4.2},
  {id: 203, name: 'Electric Kettle 1.7L', price: 4299, category: 'Kitchen', img: 'https://emaanelectronics.pk/wp-content/uploads/2025/05/ast-1455778.jpg.pub_.thumb_.644.644.jpg', rating: 4.6},
  {id: 204, name: 'Chef Knife 8"', price: 2999, category: 'Kitchen', img: 'https://wusthof.com/cdn/shop/products/Wu_estof_Classic_8-inch_Chef_Bobbi_Lin_0348x_58ab572f-cc6f-40b4-9597-451149205c05.jpg?v=1718306645&width=1200', rating: 4.3},
  {id: 205, name: 'Food Storage Containers', price: 3299, category: 'Kitchen', img: 'https://eveen.pk/cdn/shop/files/8454E467-CD15-4BC9-8E27-7CDE5B874598.jpg?v=1730308325', rating: 4.1},
  {id: 206, name: 'Air Fryer Compact', price: 18999, category: 'Kitchen', img: 'https://bydash.com/cdn/shop/products/DMAF250AQ_AirCrisp_2QT_Analog_IO_2.jpg?v=1666284427&width=1946', rating: 4.5},
  // Toys (6)
  {id: 301, name: 'Building Blocks 500pcs', price: 6499, category: 'Toys', img: 'https://m.media-amazon.com/images/I/71ml4R7MXmL._AC_UF894,1000_QL80_.jpg', rating: 4.4},
  {id: 302, name: 'Remote Car Turbo', price: 3999, category: 'Toys', img: 'https://m.media-amazon.com/images/I/51BYcB6GLKL._SL500_.jpg', rating: 4.1},
  {id: 303, name: 'Puzzle 1000pcs', price: 2799, category: 'Toys', img: 'https://bachaaparty.com/cdn/shop/files/81KsxgE8lgS._AC_SL1500.jpg?v=1684307043&width=1080', rating: 4.0},
  {id: 304, name: 'Plush Teddy XL', price: 3499, category: 'Toys', img: 'https://i5.walmartimages.com/asr/40c0f9ff-ac73-4904-90aa-731ae5646a18.4e79044db8e6ea34bb2ec7730ab7f2c4.jpeg', rating: 4.2},
  {id: 305, name: 'Art & Craft Kit', price: 2199, category: 'Toys', img: 'https://images.meesho.com/images/products/43411229/awgfr_512.webp?width=512', rating: 4.3},
  {id: 306, name: 'Board Game Family Fun', price: 4599, category: 'Toys', img: 'https://m.media-amazon.com/images/I/714aOGItJ5L._AC_UF350,350_QL80_.jpg', rating: 4.5},
];

// ---------- Utilities ----------
const currency = (n) => `Rs ${n.toLocaleString('en-PK')}`;
const getCart = () => JSON.parse(localStorage.getItem('cart') || '[]');
const saveCart = (c) => localStorage.setItem('cart', JSON.stringify(c));

function markActiveNav(text) {
  document.querySelectorAll('.navbar .nav-link').forEach(a => {
    if (a.textContent.trim() === text) a.classList.add('active');
    else a.classList.remove('active');
  });
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const count = getCart().reduce((sum, it) => sum + it.qty, 0);
  badge.textContent = count;
}

// ---------- Search ----------
function handleSearch() {
  const input = document.getElementById('searchInput');
  const term = (input?.value || '').trim().toLowerCase();
  const container = document.getElementById('product-list');
  if (!container) return;
  const visibleCards = Array.from(container.querySelectorAll('[data-name]'));
  visibleCards.forEach(card => {
    const name = card.getAttribute('data-name');
    card.style.display = name.includes(term) ? '' : 'none';
  });
}

// ---------- Rendering ----------
function renderProducts(containerId, category = 'ALL') {
  const container = document.getElementById(containerId);
  if (!container) return;
  let items = PRODUCTS;
  if (category !== 'ALL') items = PRODUCTS.filter(p => p.category === category);

  container.innerHTML = '';
  if (!items.length) {
    container.innerHTML = '<div class="col-12 text-center text-muted">No products found.</div>';
    return;
  }

  items.forEach(p => {
    const col = document.createElement('div');
    col.className = 'col-12 col-sm-6 col-md-4 col-lg-3';
    col.setAttribute('data-name', p.name.toLowerCase());
    col.innerHTML = `
      <div class="card h-100">
        <img class="card-img-top product-img" src="${p.img}" alt="${p.name}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${p.name}</h5>
          <div class="mb-1 rating">★ ${p.rating}</div>
          <div class="mb-2 price">${currency(p.price)}</div>
          <div class="mt-auto d-grid gap-2">
            <button class="btn btn-sm btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>
            <a class="btn btn-sm btn-outline-secondary" href="cart.html">Go to Cart</a>
          </div>
        </div>
      </div>`;
    container.appendChild(col);
  });
}

// ---------- Cart Operations ----------
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += 1; else cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, qty: 1 });
  saveCart(cart);
  updateCartBadge();
  showToast(`${p.name} added to cart`);
}

function showToast(message) {
  // Lightweight toast using Bootstrap
  const el = document.createElement('div');
  el.className = 'toast align-items-center text-bg-dark border-0 position-fixed top-0 end-0 m-3';
  el.setAttribute('role', 'alert');
  el.innerHTML = `<div class="d-flex"><div class="toast-body">${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
  document.body.appendChild(el);
  const t = new bootstrap.Toast(el, { delay: 1400 });
  t.show();
  el.addEventListener('hidden.bs.toast', () => el.remove());
}

function loadCartTable() {
  const tbody = document.getElementById('cartTableBody');
  const totalEl = document.getElementById('cartTotal');
  if (!tbody) return;
  const cart = getCart();
  tbody.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <div class="d-flex align-items-center gap-2">
          <img src="${item.img}" alt="${item.name}" width="60" height="60" style="object-fit:cover;border-radius:6px;">
          <div>
            <div class="fw-semibold">${item.name}</div>
            <div class="text-muted small">ID: ${item.id}</div>
          </div>
        </div>
      </td>
      <td>${currency(item.price)}</td>
      <td>
        <div class="input-group input-group-sm" style="width: 140px;">
          <button class="btn btn-outline-secondary" type="button" onclick="changeQty(${item.id}, -1)">-</button>
          <input type="text" class="form-control text-center" value="${item.qty}" readonly>
          <button class="btn btn-outline-secondary" type="button" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </td>
      <td>${currency(subtotal)}</td>
      <td><button class="btn btn-sm btn-danger" onclick="removeItem(${item.id})">Remove</button></td>`;
    tbody.appendChild(tr);
  });
  if (totalEl) totalEl.textContent = currency(total);
}

function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart.splice(cart.indexOf(item), 1);
  saveCart(cart);
  loadCartTable();
  updateCartBadge();
}

function removeItem(id) {
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  loadCartTable();
  updateCartBadge();
}

// ---------- Order ----------
function populateOrderSummary() {
  const list = document.getElementById('orderSummary');
  const totalEl = document.getElementById('orderTotal');
  if (!list) return;
  const cart = getCart();
  list.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML = `<span>${item.name} <span class='text-muted'>(x${item.qty})</span></span><span>${currency(item.price * item.qty)}</span>`;
    list.appendChild(li);
  });
  if (totalEl) totalEl.textContent = currency(total);
}

function setupOrderForm() {
  const form = document.getElementById('orderForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    e.stopPropagation();
    form.classList.add('was-validated');
    if (!form.checkValidity()) return;

    const order = {
      id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      customer: {
        name: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        city: document.getElementById('city').value.trim(),
        address: document.getElementById('address').value.trim(),
        postal: document.getElementById('postal').value.trim(),
        payment: document.getElementById('payment').value,
      },
      items: getCart(),
      total: getCart().reduce((acc, i) => acc + i.price * i.qty, 0),
      createdAt: new Date().toISOString()
    };

    // Save order and clear cart
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.removeItem('cart');
    updateCartBadge();

    // Show confirmation
    const confirmationText = document.getElementById('confirmationText');
    confirmationText.innerHTML = `
      <p>Thank you, <strong>${order.customer.name}</strong>! Your order <strong>${order.id}</strong> has been placed.</p>
      <p>Total Amount: <strong>${currency(order.total)}</strong></p>
      <p>A confirmation may be sent to <strong>${order.customer.email}</strong>.</p>`;
    const modal = new bootstrap.Modal(document.getElementById('confirmationModal'));
    modal.show();

    // Reset form
    form.reset();
    form.classList.remove('was-validated');
    populateOrderSummary();
  });
}

// ---------- Expose globally for inline handlers ----------
window.renderProducts = renderProducts;
window.addToCart = addToCart;
window.loadCartTable = loadCartTable;
window.changeQty = changeQty;
window.removeItem = removeItem;
window.populateOrderSummary = populateOrderSummary;
window.setupOrderForm = setupOrderForm;
window.markActiveNav = markActiveNav;
window.handleSearch = handleSearch;
