/* ===========================
   I Wish — E-Commerce App.js
   All frontend functionality
   =========================== */

// ======= PRODUCT DATA =======
const PRODUCTS = [
  // Fashion
  { id:1, name:"Linen Olive Cargo Jacket", category:"fashion", price:3499, originalPrice:5999, rating:4.7, reviews:238, discount:42, stock:15, badge:"sale", image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80", desc:"Premium military-inspired linen cargo jacket. Perfect for casual and semi-formal occasions. Features multiple pockets and adjustable fit." },
  { id:2, name:"Structured Oxford Shirt", category:"fashion", price:1799, originalPrice:2999, rating:4.5, reviews:142, discount:40, stock:32, badge:"new", image:"https://images.unsplash.com/photo-1602810316693-3667c854239a?w=500&q=80", desc:"Classic Oxford shirt with premium cotton weave. Versatile enough for office or weekend outings. Easy care fabric." },
  { id:3, name:"High-Waist Tapered Trousers", category:"fashion", price:2199, originalPrice:3499, rating:4.6, reviews:87, discount:37, stock:20, badge:"hot", image:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500&q=80", desc:"Sophisticated tapered trousers in breathable wool blend. Timeless cut that works from desk to dinner." },
  { id:4, name:"Oversized Linen Blazer", category:"fashion", price:4299, originalPrice:7999, rating:4.8, reviews:312, discount:46, stock:8, badge:"sale", image:"https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=500&q=80", desc:"Relaxed oversized blazer in premium linen. The season's must-have. Pair with anything from jeans to formal trousers." },

  // Electronics
  { id:5, name:"Wireless Noise-Cancel Headphones", category:"electronics", price:8999, originalPrice:14999, rating:4.9, reviews:1024, discount:40, stock:5, badge:"hot", image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80", desc:"Industry-leading noise cancellation with 30-hour battery life. Premium leather ear cups and studio-quality sound." },
  { id:6, name:"Mechanical RGB Gaming Keyboard", category:"electronics", price:5499, originalPrice:8999, rating:4.7, reviews:456, discount:39, stock:22, badge:"new", image:"https://images.unsplash.com/photo-1586776977607-310e9c725c37?w=500&q=80", desc:"Cherry MX switches, full RGB backlighting, aircraft-grade aluminum frame. Built for competitive gaming." },
  { id:7, name:"4K Action Camera Pro", category:"electronics", price:12999, originalPrice:22000, rating:4.8, reviews:287, discount:41, stock:11, badge:"sale", image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80", desc:"Shoot stunning 4K60fps footage. Waterproof to 10m, 6-axis stabilization, and 2-hour battery. Adventure-ready." },
  { id:8, name:"Smart Home Speaker Hub", category:"electronics", price:3999, originalPrice:6499, rating:4.5, reviews:198, discount:38, stock:40, badge:"", image:"https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500&q=80", desc:"360° premium sound, built-in smart assistant, multi-room audio sync. The heart of your smart home." },

  // Shoes
  { id:9, name:"Chunky Sole Leather Sneakers", category:"shoes", price:4999, originalPrice:7999, rating:4.8, reviews:521, discount:38, stock:18, badge:"hot", image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", desc:"Premium full-grain leather upper with cushioned chunky sole. Where streetwear meets craftsmanship." },
  { id:10, name:"Military Lace-Up Boots", category:"shoes", price:5499, originalPrice:8999, rating:4.9, reviews:204, discount:39, stock:7, badge:"new", image:"https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&q=80", desc:"Genuine leather combat boots with Goodyear welt construction. Built to last, styled to impress." },
  { id:11, name:"Suede Chelsea Boots", category:"shoes", price:3999, originalPrice:6499, rating:4.6, reviews:168, discount:38, stock:25, badge:"", image:"https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=500&q=80", desc:"Premium suede Chelsea boots with elastic side panels. Effortlessly sleek and season-proof." },

  // Watches
  { id:12, name:"Minimalist Automatic Watch", category:"watches", price:9999, originalPrice:18000, rating:4.9, reviews:412, discount:44, stock:6, badge:"hot", image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", desc:"Swiss automatic movement, sapphire crystal glass, 316L stainless steel case. 50m water resistant." },
  { id:13, name:"Chronograph Sports Watch", category:"watches", price:7499, originalPrice:12999, rating:4.7, reviews:289, discount:42, stock:14, badge:"sale", image:"https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=500&q=80", desc:"100m water resistant chronograph with tachymeter bezel. Built for performance, designed for style." },
  { id:14, name:"Gold-Tone Dress Watch", category:"watches", price:5999, originalPrice:9999, rating:4.8, reviews:178, discount:40, stock:10, badge:"new", image:"https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=500&q=80", desc:"Refined gold-tone case on genuine leather strap. Quartz precision with exhibition caseback." },

  // Perfumes
  { id:15, name:"Oud & Amber Intense EDP", category:"perfumes", price:3499, originalPrice:5999, rating:4.8, reviews:367, discount:42, stock:30, badge:"hot", image:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=500&q=80", desc:"Rich oud wood and warm amber accord. Long-lasting 12-hour fragrance. 100ml Eau de Parfum." },
  { id:16, name:"Cedarwood & Vetiver EDP", category:"perfumes", price:2799, originalPrice:4499, rating:4.6, reviews:198, discount:38, stock:45, badge:"new", image:"https://images.unsplash.com/photo-1600612253971-183e03eb1d05?w=500&q=80", desc:"Sophisticated woody blend with earthy vetiver base. A modern masculine signature scent." },
  { id:17, name:"Rose & Sandalwood EDT", category:"perfumes", price:1999, originalPrice:3299, rating:4.5, reviews:142, discount:39, stock:55, badge:"", image:"https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=500&q=80", desc:"Floral and warm, this elegant EDT opens with fresh rose and settles into creamy sandalwood." },

  // Gaming
  { id:18, name:"Pro Gaming Mouse 25K DPI", category:"gaming", price:4499, originalPrice:7999, rating:4.9, reviews:876, discount:44, stock:35, badge:"hot", image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&q=80", desc:"25,000 DPI optical sensor, 11 programmable buttons, 100-hour battery, ultra-light 69g design." },
  { id:19, name:"Gaming Controller Elite", category:"gaming", price:6999, originalPrice:11999, rating:4.8, reviews:443, discount:42, stock:12, badge:"sale", image:"https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=500&q=80", desc:"Remappable paddles, adjustable trigger stops, wrap-around rubber grip. Tournament-grade control." },
  { id:20, name:"Curved Gaming Monitor 165Hz", category:"gaming", price:22999, originalPrice:38000, rating:4.7, reviews:234, discount:40, stock:5, badge:"sale", image:"https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=500&q=80", desc:"27\" 1440p curved VA panel, 165Hz refresh, 1ms response, AMD FreeSync Premium, HDR400." },
];

// ======= STATE =======
let cart = JSON.parse(localStorage.getItem('iwish_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('iwish_wishlist') || '[]');
let user = JSON.parse(localStorage.getItem('iwish_user') || 'null');
let currentFilter = 'all';
let currentSort = 'default';
let displayedCount = 8;
let filteredProducts = [...PRODUCTS];

// ======= INIT =======
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateBadges();
  initScrollBehavior();
  startCountdown();
  if (user) updateUserUI();
});

// ======= NAVBAR =======
function initScrollBehavior() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });
}

document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

document.getElementById('searchToggle').addEventListener('click', () => {
  document.getElementById('searchBar').classList.toggle('open');
  if (document.getElementById('searchBar').classList.contains('open')) {
    document.getElementById('searchInput').focus();
  }
});

document.getElementById('cartBtn').addEventListener('click', () => openCart());
document.getElementById('wishlistBtn').addEventListener('click', () => openWishlist());
document.getElementById('userBtn').addEventListener('click', () => {
  if (user) showToast(`👋 Welcome, ${user.name}!`, 'success');
  else openAuthModal();
});

// Search
document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') performSearch();
});

function performSearch() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  if (!q) return;
  filteredProducts = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.includes(q) ||
    p.desc.toLowerCase().includes(q)
  );
  currentFilter = 'all';
  displayedCount = 8;
  renderProducts();
  document.getElementById('searchBar').classList.remove('open');
  document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  updateFilterTags('all');
}

// ======= PRODUCTS =======
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const toShow = filteredProducts.slice(0, displayedCount);
  grid.innerHTML = toShow.map((p, i) => productCard(p, i)).join('');
  const btn = document.getElementById('loadMoreBtn');
  btn.style.display = filteredProducts.length > displayedCount ? 'inline-flex' : 'none';
}

function productCard(p, i) {
  const isWished = wishlist.some(w => w.id === p.id);
  const hearts = isWished ? '❤️' : '🤍';
  const wishClass = isWished ? 'wishlisted' : '';
  return `
    <div class="product-card" style="animation-delay:${i * 0.06}s" onclick="openProductModal(${p.id})">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge === 'sale' ? `${p.discount}% OFF` : p.badge.toUpperCase()}</span>` : ''}
        <div class="product-actions" onclick="event.stopPropagation()">
          <button class="action-btn ${wishClass}" onclick="toggleWishlist(${p.id})" title="Wishlist">${hearts}</button>
          <button class="action-btn" onclick="quickAddToCart(${p.id})" title="Quick Add">🛒</button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-category">${p.category}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          <span class="stars-display">${getStars(p.rating)}</span>
          <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price-row">
          <span class="price-current">₹${p.price.toLocaleString()}</span>
          <span class="price-original">₹${p.originalPrice.toLocaleString()}</span>
          <span class="price-discount">${p.discount}% off</span>
        </div>
        <button class="add-to-cart-btn" onclick="event.stopPropagation(); quickAddToCart(${p.id})">
          Add to Cart
        </button>
      </div>
    </div>
  `;
}

function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
}

function filterCategory(cat) {
  currentFilter = cat;
  displayedCount = 8;
  document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });

  if (cat === 'all' || cat === 'sale') {
    filteredProducts = cat === 'sale'
      ? PRODUCTS.filter(p => p.discount >= 40)
      : [...PRODUCTS];
  } else {
    filteredProducts = PRODUCTS.filter(p => p.category === cat);
  }
  applySortToFiltered();
  renderProducts();
  updateFilterTags(cat);
}

function updateFilterTags(cat) {
  document.querySelectorAll('.filter-tag').forEach(btn => btn.classList.remove('active'));
  const match = [...document.querySelectorAll('.filter-tag')].find(b =>
    b.textContent.trim().toLowerCase().includes(cat === 'all' ? 'all' : cat)
  );
  if (match) match.classList.add('active');
}

function sortProducts(val) {
  currentSort = val;
  applySortToFiltered();
  renderProducts();
}

function applySortToFiltered() {
  switch(currentSort) {
    case 'price-low': filteredProducts.sort((a,b) => a.price - b.price); break;
    case 'price-high': filteredProducts.sort((a,b) => b.price - a.price); break;
    case 'rating': filteredProducts.sort((a,b) => b.rating - a.rating); break;
    case 'newest': filteredProducts.sort((a,b) => b.id - a.id); break;
    default: filteredProducts.sort((a,b) => a.id - b.id);
  }
}

function loadMore() {
  displayedCount += 8;
  renderProducts();
}

function scrollToShop() { document.getElementById('shop').scrollIntoView({ behavior: 'smooth' }); }
function scrollToCategories() { document.getElementById('categories').scrollIntoView({ behavior: 'smooth' }); }

// ======= PRODUCT MODAL =======
function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const isWished = wishlist.some(w => w.id === id);
  const inCart = cart.find(c => c.id === id);
  document.getElementById('productModalContent').innerHTML = `
    <div class="product-modal-inner">
      <div class="pm-image"><img src="${p.image}" alt="${p.name}"></div>
      <div class="pm-details">
        <p class="pm-category">${p.category.toUpperCase()}</p>
        <h2 class="pm-name">${p.name}</h2>
        <div class="pm-rating">
          <span class="stars-display">${getStars(p.rating)}</span>
          <span class="rating-count">${p.rating} · ${p.reviews.toLocaleString()} reviews</span>
        </div>
        <div class="pm-price-row">
          <span class="pm-price-current">₹${p.price.toLocaleString()}</span>
          <span class="pm-price-orig">₹${p.originalPrice.toLocaleString()}</span>
          <span class="pm-price-disc">${p.discount}% off</span>
        </div>
        <p class="pm-desc">${p.desc}</p>
        <p class="pm-stock">✓ ${p.stock > 10 ? 'In Stock' : `Only ${p.stock} left!`}</p>
        <div class="pm-actions">
          <button class="btn-primary" onclick="quickAddToCart(${p.id}); closeProductModal()">
            ${inCart ? 'Add Again' : 'Add to Cart'} 🛒
          </button>
          <button class="action-btn" onclick="toggleWishlist(${p.id}); this.textContent='${isWished ? '🤍' : '❤️'}'" title="Wishlist" style="font-size:20px; border: 2px solid var(--olive); border-radius: var(--radius); width:48px; height:48px; display:flex; align-items:center; justify-content:center;">
            ${isWished ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </div>
  `;
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeProductModal() {
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('productModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeProductModal();
});

// ======= CART =======
function quickAddToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...p, qty: 1 });
  saveCart();
  updateBadges();
  renderCartItems();
  showToast(`✓ ${p.name} added to cart`, 'success');
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateBadges();
  renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCartItems();
  updateBadges();
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (!cart.length) {
    container.innerHTML = `<div class="empty-state"><svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><p>Your cart is empty</p></div>`;
    footer.style.display = 'none';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">₹${(item.price * item.qty).toLocaleString()}</p>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('cartTotal').textContent = `₹${total.toLocaleString()}`;
  footer.style.display = 'flex';
}

function saveCart() { localStorage.setItem('iwish_cart', JSON.stringify(cart)); }

function openCart() {
  renderCartItems();
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('sidebarOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ======= WISHLIST =======
function toggleWishlist(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const exists = wishlist.findIndex(w => w.id === id);
  if (exists >= 0) {
    wishlist.splice(exists, 1);
    showToast(`Removed from wishlist`, '');
  } else {
    wishlist.push(p);
    showToast(`❤️ ${p.name} added to wishlist`, 'success');
  }
  localStorage.setItem('iwish_wishlist', JSON.stringify(wishlist));
  updateBadges();
  renderProducts(); // re-render to update heart icons
  renderWishlistItems();
}

function renderWishlistItems() {
  const container = document.getElementById('wishlistItems');
  if (!wishlist.length) {
    container.innerHTML = `<div class="empty-state"><svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg><p>Your wishlist is empty</p></div>`;
    return;
  }
  container.innerHTML = wishlist.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">₹${item.price.toLocaleString()}</p>
        <div class="cart-item-qty" style="margin-top:10px; gap:8px">
          <button class="qty-btn" style="width:auto; padding:4px 12px; border-radius:20px; font-size:12px; border-radius:var(--radius-pill)" onclick="quickAddToCart(${item.id}); showToast('Added to cart','success')">Add to Cart</button>
          <button class="cart-item-remove" onclick="toggleWishlist(${item.id})">Remove</button>
        </div>
      </div>
    </div>
  `).join('');
}

function openWishlist() {
  renderWishlistItems();
  document.getElementById('wishlistSidebar').classList.add('open');
  document.getElementById('sidebarOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSidebars() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('wishlistSidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function updateBadges() {
  const cartCount = cart.reduce((s,c) => s + c.qty, 0);
  const wishCount = wishlist.length;
  const cb = document.getElementById('cartBadge');
  const wb = document.getElementById('wishBadge');
  cb.textContent = cartCount; cb.classList.toggle('visible', cartCount > 0);
  wb.textContent = wishCount; wb.classList.toggle('visible', wishCount > 0);
}

// ======= AUTH MODAL =======
function openAuthModal() {
  document.getElementById('authModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('authModal').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('authModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal();
});

function switchTab(tab) {
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
  document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('signupForm').style.display = tab === 'signup' ? 'block' : 'none';
}

function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPassword').value;
  if (!email || !pass) { showToast('Please fill in all fields', ''); return; }
  // Simulate login
  const userData = { name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1), email };
  localStorage.setItem('iwish_user', JSON.stringify(userData));
  user = userData;
  updateUserUI();
  closeModal();
  showToast(`👋 Welcome back, ${userData.name}!`, 'success');
}

function doSignup() {
  const first = document.getElementById('signupFirst').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass = document.getElementById('signupPass').value;
  if (!first || !email || !pass) { showToast('Please fill in all fields', ''); return; }
  const userData = { name: first, email };
  localStorage.setItem('iwish_user', JSON.stringify(userData));
  user = userData;
  updateUserUI();
  closeModal();
  showToast(`🎉 Account created! Welcome, ${first}!`, 'success');
}

function guestLogin() {
  closeModal();
  showToast('Continuing as guest. Sign in for a better experience!', '');
}

function updateUserUI() {
  // Could update nav to show user name
  document.getElementById('userBtn').title = user ? `Hi, ${user.name}` : 'Account';
}

// ======= CHECKOUT =======
function checkout() {
  if (!cart.length) { showToast('Your cart is empty!', ''); return; }
  if (!user) {
    closeSidebars();
    openAuthModal();
    showToast('Please login to checkout', '');
    return;
  }
  const total = cart.reduce((s,c) => s + c.price * c.qty, 0);
  showCheckoutModal(total);
}

function showCheckoutModal(total) {
  closeSidebars();
  document.getElementById('authModal').innerHTML = `
    <div class="modal-box" style="max-width:560px">
      <button class="modal-close" onclick="closeModal()">✕</button>
      <div style="text-align:center; margin-bottom:28px">
        <div style="font-size:3rem; margin-bottom:12px">🛍️</div>
        <h3 style="font-family:var(--font-display); font-size:1.5rem; font-weight:600; margin-bottom:6px">Order Summary</h3>
        <p style="color:var(--text-muted); font-size:14px">${cart.length} item${cart.length > 1 ? 's' : ''} · Total: <strong style="color:var(--olive-dark)">₹${total.toLocaleString()}</strong></p>
      </div>
      <div style="background:var(--olive-faint); border-radius:var(--radius); padding:20px; margin-bottom:20px; border:1px solid rgba(85,107,47,0.15)">
        ${cart.map(c => `<div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:14px"><span>${c.name} × ${c.qty}</span><strong>₹${(c.price*c.qty).toLocaleString()}</strong></div>`).join('')}
        <div style="border-top:1px solid rgba(85,107,47,0.2); margin-top:12px; padding-top:12px; display:flex; justify-content:space-between; font-size:15px; font-weight:600"><span>Total</span><span style="color:var(--olive-dark)">₹${total.toLocaleString()}</span></div>
        <p style="font-size:12px; color:var(--olive); margin-top:8px">✓ Free delivery included · COD available</p>
      </div>
      <div style="margin-bottom:16px">
        <p style="font-size:13px; font-weight:600; margin-bottom:12px; color:var(--black)">Select Payment</p>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px">
          ${['💳 Card', '📱 UPI', '🏦 Net Banking', '💵 COD'].map(m => `<label style="display:flex; align-items:center; gap:8px; padding:12px; border:1.5px solid var(--grey-light); border-radius:var(--radius); cursor:pointer; font-size:13px; transition:border-color 0.2s" onmouseover="this.style.borderColor='var(--olive)'" onmouseout="this.style.borderColor='var(--grey-light)'"><input type="radio" name="pay" style="accent-color:var(--olive)"> ${m}</label>`).join('')}
        </div>
      </div>
      <button class="btn-primary full-width" onclick="placeOrder()">Place Order →</button>
    </div>
  `;
  document.getElementById('authModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function placeOrder() {
  closeModal();
  cart = [];
  saveCart();
  updateBadges();
  renderCartItems();
  // Show success
  setTimeout(() => {
    document.getElementById('authModal').innerHTML = `
      <div class="modal-box" style="text-align:center; max-width:420px">
        <div style="font-size:4rem; margin-bottom:16px; animation: pulse 1s ease">✅</div>
        <h3 style="font-family:var(--font-display); font-size:1.8rem; font-weight:600; margin-bottom:8px; color:var(--olive-dark)">Order Placed!</h3>
        <p style="color:var(--text-muted); margin-bottom:24px; font-size:15px; line-height:1.7">Your order has been confirmed and will be delivered in 2–5 business days. You'll receive a tracking link via email.</p>
        <p style="font-size:13px; color:var(--text-muted); margin-bottom:20px">Order ID: <strong>#IW${Date.now().toString().slice(-6)}</strong></p>
        <button class="btn-primary full-width" onclick="closeModal()">Continue Shopping 🛍️</button>
      </div>
    `;
    document.getElementById('authModal').classList.add('open');
  }, 100);
  document.body.style.overflow = 'hidden';
}

// ======= CONTACT =======
function submitContact(e) {
  e.preventDefault();
  showToast('✓ Message sent! We\'ll reply within 24 hours.', 'success');
  e.target.reset();
}

// ======= NEWSLETTER =======
function subscribeNewsletter() {
  const email = document.getElementById('newsletterEmail').value.trim();
  if (!email || !email.includes('@')) { showToast('Please enter a valid email', ''); return; }
  showToast('🎉 Subscribed! Welcome to I Wish!', 'success');
  document.getElementById('newsletterEmail').value = '';
}

// ======= COUNTDOWN =======
function startCountdown() {
  // Target: 8 hours from page load
  let target = Date.now() + 8 * 3600 * 1000 + 34 * 60 * 1000 + 12 * 1000;
  function update() {
    const diff = Math.max(0, target - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('hours').textContent = String(h).padStart(2, '0');
    document.getElementById('mins').textContent = String(m).padStart(2, '0');
    document.getElementById('secs').textContent = String(s).padStart(2, '0');
  }
  update();
  setInterval(update, 1000);
}

// ======= TOAST =======
function showToast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ======= CLOSE ON ESC =======
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeProductModal();
    closeSidebars();
  }
});
