
'use strict';


const FARMS = [
  {
    name:        'Ferme El Amal',
    location:    'Oued Zem, Béni Mellal',
    description: "Une ferme familiale de trois générations, cultivant des varieties d'olives marocaines traditionnelles sur un sol riche en minéraux.",
    hectares:    42,
    image:       'a-professional-landscape-photograph-of-a_F-z5ElOaS4eAgiUW4Ol2pQ_vGrxt5VoSrCdudn9vt3Q1Q_cover_sd.jpeg',
  },
  {
    name:        'Domaine Bni Chiker',
    location:    'Fquih Ben Saleh, Khénifra',
    description: "Exploitation certifiée bio depuis 2018, récompensée pour la qualité de ses oliviers et la pureté de sa production.",
    hectares:    65,
    image:       'https://images.unsplash.com/photo-1504279577054-acfeccf8fc52?w=600&q=80',
  },
  {
    name:        "Terre d'Or Chaouia",
    location:    'Kasba Tadla, Béni Mellal',
    description: "Des oliveraies longeant l'Oued Oum Er-Rbia, profitant d'une eau naturelle et d'un microclimat méditerranéen exceptionnel.",
    hectares:    38,
    image:       'a-professional-photograph-of-an-expansiv_KtQmiLGKQvapcfIPAqc-pg_iWQ3-XH_TDCFarMK-fOxkQ_sd.jpeg',
  },
];


const CERTS = [
  {
    icon:  '🌿',
    title: 'Bio Certifié',
    desc:  'Nos huiles sont certifiées biologiques par l\'organisme Ecocert Maroc. Aucun pesticide ni engrais chimique.',
  },
  {
    icon:  '🏅',
    title: 'IGP Maroc',
    desc:  'Indication Géographique Protégée garantissant l\'origine et la qualité de notre huile de la région de Béni Mellal-Khénifra.',
  },
  {
    icon:  '☘️',
    title: 'Sans Pesticides',
    desc:  'Culture entièrement naturelle. Nos oliviers sont traités uniquement avec des solutions biologiques respectueuses de l\'environnement.',
  },
];


const STEPS = [
  { icon: '🫒', title: 'Récolte à la main',  desc: 'Cueillette manuelle au moment optimal de maturité pour préserver les arômes.' },
  { icon: '🚿', title: 'Tri & Lavage',        desc: 'Sélection rigoureuse des olives et lavage à l\'eau pure avant extraction.' },
  { icon: '⚙️', title: 'Pressage à froid',   desc: 'Extraction à moins de 27 °C pour conserver toutes les propriétés nutritives.' },
  { icon: '🍶', title: 'Mise en bouteille',   desc: 'Conditionnement sous atmosphère protégée pour garantir la fraîcheur.' },
];


let products = [
  {
    id: 1,
    title: 'ZAYFBS – Huile d’Olive Extra Vierge “Tradition Atlas”',
    price: 89,
    description: 'Pressée à froid à partir d’olives soigneusement sélectionnées des montagnes de l’Atlas.',
    image: 'ultra-realistic-product-photography-of-a_8EiAU9KvSBi6fDvF8_cteg_jCmldbEJSr-4yKJGMzKWNQ_sd.jpeg'
  },
  {
    id: 2,
    title: 'ZAYFBS – Huile d’Olive Bio “Réserve Nature”',
    price: 129,
    description: 'Huile certifiée biologique, extraite artisanalement.',
    image: 'a-high-end-product-photography-shot-of-a_f3GSYRMXTDuhQLEyt3_SOw_GsSbbYxKTOGgxyvQbNxbuA_sd.jpeg'
  },
  {
    id: 3,
    title: 'ZAYFBS – Huile d’Olive Infusée “Citron Fraîcheur”',
    price: 105,
    description: 'Infusion naturelle de citron marocain.',
    image: '3.jpeg'
  },
  {
    id: 4,
    title: 'ZAYFBS – Huile d’Olive “Douceur Quotidienne”',
    price: 75,
    description: 'Huile légère et douce pour usage quotidien.',
    image: '4.jpeg'
  }
];




let cart = [];


let editingId = null;


const contactState = { name: false, email: false, msg: false };


let toastTimer = null;




function generateId() {
  return Date.now();
}


function escapeHtml(str) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(str).replace(/[&<>"']/g, ch => map[ch]);
}


function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}


function observeFadeIn() {
  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}


function renderFarms() {
  const grid = document.getElementById('farmsGrid');
  grid.innerHTML = FARMS.map(f => `
    <div class="farm-card fade-in">
      <img
        src="${escapeHtml(f.image)}"
        alt="${escapeHtml(f.name)}"
        class="farm-img"
        loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80'"
      />
      <div class="farm-body">
        <h3 class="farm-name">${escapeHtml(f.name)}</h3>
        <div class="farm-loc">📍 ${escapeHtml(f.location)}</div>
        <p class="farm-desc">${escapeHtml(f.description)}</p>
        <span class="farm-hectares">🌳 ${f.hectares} hectares</span>
      </div>
    </div>
  `).join('');
}


function renderCerts() {
  document.getElementById('certsGrid').innerHTML = CERTS.map(c => `
    <div class="cert-card fade-in">
      <div class="cert-icon">
        ${c.img ? `<img src="${escapeHtml(c.img)}" alt="${escapeHtml(c.title)}">` : c.icon}
      </div>
      <h3 class="cert-title">${escapeHtml(c.title)}</h3>
      <p class="cert-desc">${escapeHtml(c.desc)}</p>
    </div>
  `).join('');
}


function renderTimeline() {
  document.getElementById('timeline').innerHTML = STEPS.map(s => `
    <div class="step fade-in">
      <div class="step-num">${s.icon}</div>
      <h4 class="step-title">${escapeHtml(s.title)}</h4>
      <p class="step-desc">${escapeHtml(s.desc)}</p>
    </div>
  `).join('');
}




function renderProducts() {
  const grid = document.getElementById('productsGrid');

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🫒</div>
        <p>Aucun produit disponible. Ajoutez-en un !</p>
      </div>`;
    return;
  }

  grid.innerHTML = products.map(p => `
    <div class="product-card fade-in" data-id="${p.id}">
      <img
        src="${escapeHtml(p.image)}"
        alt="${escapeHtml(p.title)}"
        class="product-img"
        loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&q=80'"
      />
      <div class="product-body">
        <h3 class="product-title">${escapeHtml(p.title)}</h3>
        <p class="product-desc">${escapeHtml(p.description)}</p>
        <div class="product-price">${p.price} <span>MAD</span></div>
        <div class="product-actions">
          <button class="btn btn-sm btn-primary"  data-action="add-to-cart" data-id="${p.id}">🛒 Ajouter</button>
          <button class="btn btn-sm btn-outline"   data-action="edit"        data-id="${p.id}">✏️ Modifier</button>
          <button class="btn btn-sm btn-danger"    data-action="delete"      data-id="${p.id}">🗑️ Supprimer</button>
        </div>
      </div>
    </div>
  `).join('');

  observeFadeIn();
}


function toggleForm() {
  const panel = document.getElementById('formPanel');
  const isOpen = panel.classList.contains('open');

  if (isOpen) {
    closeForm();
  } else {
    editingId = null;
    document.getElementById('formTitle').textContent = '➕ Nouveau produit';
    document.getElementById('submitProductBtn').textContent = 'Ajouter';
    clearFormFields();
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}


function closeForm() {
  const panel = document.getElementById('formPanel');
  panel.classList.remove('open');
  panel.setAttribute('aria-hidden', 'true');
  editingId = null;
  clearFormFields();
}


function clearFormFields() {
  ['pImg', 'pTitle', 'pDesc', 'pPrice'].forEach(id => {
    document.getElementById(id).value = '';
  });
  ['pImgErr', 'pTitleErr', 'pDescErr', 'pPriceErr'].forEach(id => {
    document.getElementById(id).classList.remove('show');
  });
}


function validateProductForm() {
  const img   = document.getElementById('pImg').value.trim();
  const title = document.getElementById('pTitle').value.trim();
  const desc  = document.getElementById('pDesc').value.trim();
  const price = parseFloat(document.getElementById('pPrice').value);

  const imgOk   = img.startsWith('http://') || img.startsWith('https://') || img.endsWith('.jpeg') || img.endsWith('.jpg') || img.endsWith('.png') || img.endsWith('.webp');
  const titleOk = title.length > 0;
  const descOk  = desc.length > 0;
  const priceOk = !isNaN(price) && price > 0;

  document.getElementById('pImgErr').classList.toggle('show',   !imgOk);
  document.getElementById('pTitleErr').classList.toggle('show', !titleOk);
  document.getElementById('pDescErr').classList.toggle('show',  !descOk);
  document.getElementById('pPriceErr').classList.toggle('show', !priceOk);

  return imgOk && titleOk && descOk && priceOk;
}


function submitProduct() {
  if (!validateProductForm()) return;

  const data = {
    image:       document.getElementById('pImg').value.trim(),
    title:       document.getElementById('pTitle').value.trim(),
    description: document.getElementById('pDesc').value.trim(),
    price:       parseFloat(document.getElementById('pPrice').value),
  };

  if (editingId !== null) {
    updateProduct(editingId, data);
  } else {
    addProduct(data);
  }
  closeForm();
}


function addProduct(data) {
  products.push({ id: generateId(), ...data });
  renderProducts();
  showToast('✅ Produit ajouté avec succès !');
}


function updateProduct(id, data) {
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return;

  products[idx] = { ...products[idx], ...data };

  
  const cartItem = cart.find(c => c.productId === id);
  if (cartItem) {
    cartItem.title = data.title;
    cartItem.price = data.price;
    cartItem.image = data.image;
    updateCartBadge();
  }

  renderProducts();
  showToast('✏️ Produit modifié avec succès !');
}


function deleteProduct(id) {
  if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) return;

  products = products.filter(p => p.id !== id);
  cart     = cart.filter(c => c.productId !== id);

  updateCartBadge();
  renderProducts();
  showToast('🗑️ Produit supprimé.');
}


function startEdit(id) {
  const p = products.find(p => p.id === id);
  if (!p) return;

  editingId = id;
  document.getElementById('pImg').value   = p.image;
  document.getElementById('pTitle').value = p.title;
  document.getElementById('pDesc').value  = p.description;
  document.getElementById('pPrice').value = p.price;
  document.getElementById('formTitle').textContent        = '✏️ Modifier le produit';
  document.getElementById('submitProductBtn').textContent = 'Enregistrer';

  const panel = document.getElementById('formPanel');
  panel.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}


function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(c => c.productId === productId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      productId: product.id,
      title:     product.title,
      price:     product.price,
      image:     product.image,
      quantity:  1,
    });
  }

  updateCartBadge();
  showToast(`🛒 "${product.title}" ajouté au panier !`);
}


function updateCartBadge() {
  const total = cart.reduce((sum, c) => sum + c.quantity, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = total;
  badge.classList.toggle('show', total > 0);
}


function changeQty(productId, delta) {
  const item = cart.find(c => c.productId === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(c => c.productId !== productId);
  }

  updateCartBadge();
  renderCart();
}


function removeFromCart(productId) {
  cart = cart.filter(c => c.productId !== productId);
  updateCartBadge();
  renderCart();
}


function clearCart() {
  if (!window.confirm('Êtes-vous sûr de vouloir vider le panier ?')) return;
  cart = [];
  updateCartBadge();
  renderCart();
  showToast('🗑️ Panier vidé.');
}


function checkout() {
  const total = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
  window.alert(
    `✅ Commande confirmée !\nTotal : ${total} MAD\n\nNous vous contacterons sous peu. Merci de votre confiance ! 🫒`
  );
  cart = [];
  updateCartBadge();
  renderCart();
  closeCart();
}


function renderCart() {
  const content = document.getElementById('cartContent');
  const footer  = document.getElementById('cartFooter');

  if (cart.length === 0) {
    content.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <p>Votre panier est vide.</p>
        <p style="margin-top:.5rem;font-size:.85rem">Ajoutez des produits depuis notre boutique !</p>
      </div>`;
    footer.classList.remove('visible');
    return;
  }

  const totalPrice = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);

  content.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img
        src="${escapeHtml(item.image)}"
        alt="${escapeHtml(item.title)}"
        onerror="this.src='https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=150&q=80'"
      />
      <div class="cart-item-info">
        <div class="cart-item-name">${escapeHtml(item.title)}</div>
        <div class="cart-item-price">${item.price} MAD / unité</div>
        <div class="cart-qty">
          <button class="qty-btn" data-cart-action="decrease" data-id="${item.productId}" aria-label="Diminuer">−</button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn" data-cart-action="increase" data-id="${item.productId}" aria-label="Augmenter">+</button>
        </div>
        <div class="cart-item-subtotal">${(item.price * item.quantity).toFixed(0)} MAD</div>
      </div>
      <button class="remove-btn" data-cart-action="remove" data-id="${item.productId}" aria-label="Retirer ${escapeHtml(item.title)}">❌</button>
    </div>
  `).join('');

  document.getElementById('cartTotal').textContent = `${totalPrice.toFixed(0)} MAD`;
  footer.classList.add('visible');
}


function openCart() {
  renderCart();
  document.getElementById('cartModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}


function closeCart() {
  document.getElementById('cartModal').classList.remove('open');
  document.body.style.overflow = '';
}

function validateContact(field) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let isValid = false;

  if (field === 'name') {
    isValid = document.getElementById('cName').value.trim().length >= 3;
    setContactFieldState('cf-name', 'cNameErr', isValid);
  } else if (field === 'email') {
    isValid = emailRegex.test(document.getElementById('cEmail').value.trim());
    setContactFieldState('cf-email', 'cEmailErr', isValid);
  } else if (field === 'msg') {
    isValid = document.getElementById('cMsg').value.trim().length >= 20;
    setContactFieldState('cf-msg', 'cMsgErr', isValid);
  }

  contactState[field] = isValid;
  updateSendBtn();
}


function setContactFieldState(fieldId, errId, isValid) {
  const wrapper = document.getElementById(fieldId);
  wrapper.classList.toggle('valid',   isValid);
  wrapper.classList.toggle('invalid', !isValid);
  document.getElementById(errId).classList.toggle('show', !isValid);
}


function updateSendBtn() {
  document.getElementById('sendBtn').disabled =
    !(contactState.name && contactState.email && contactState.msg);
}


function submitContact() {
  if (!(contactState.name && contactState.email && contactState.msg)) return;
  document.getElementById('contactSuccess').classList.add('show');
  resetContactFields();
  showToast('✉️ Message envoyé avec succès !');
}


function resetContactFields() {
  ['cName', 'cEmail', 'cMsg'].forEach(id => {
    document.getElementById(id).value = '';
  });
  ['cf-name', 'cf-email', 'cf-msg'].forEach(id => {
    document.getElementById(id).classList.remove('valid', 'invalid');
  });
  ['cNameErr', 'cEmailErr', 'cMsgErr'].forEach(id => {
    document.getElementById(id).classList.remove('show');
  });
  contactState.name  = false;
  contactState.email = false;
  contactState.msg   = false;
  updateSendBtn();
}


function resetContact() {
  resetContactFields();
  document.getElementById('contactSuccess').classList.remove('show');
}


function updateActiveNav() {
  const ids = ['accueil', 'produits', 'contact'];
  let current = 'accueil';

  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 120) current = id;
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}




function handleProductsGridClick(e) {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;

  const id     = parseInt(btn.dataset.id, 10);
  const action = btn.dataset.action;

  if (action === 'add-to-cart') addToCart(id);
  if (action === 'edit')        startEdit(id);
  if (action === 'delete')      deleteProduct(id);
}


function handleCartPanelClick(e) {
  const btn = e.target.closest('[data-cart-action]');
  if (!btn) return;

  const id     = parseInt(btn.dataset.id, 10);
  const action = btn.dataset.cartAction;

  if (action === 'increase') changeQty(id, +1);
  if (action === 'decrease') changeQty(id, -1);
  if (action === 'remove')   removeFromCart(id);
}



document.addEventListener('DOMContentLoaded', () => {

 
  if (document.getElementById('farmsGrid')) renderFarms();
  if (document.getElementById('certsGrid')) renderCerts();
  if (document.getElementById('timeline')) renderTimeline();
  if (document.getElementById('productsGrid')) renderProducts();

  
  setTimeout(observeFadeIn, 100);

  
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
    updateActiveNav();
    observeFadeIn();
  }, { passive: true });

  window.addEventListener('resize', observeFadeIn, { passive: true });

  
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const expanded = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', expanded);
    hamburger.setAttribute('aria-expanded', String(expanded));
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  
  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  document.getElementById('checkoutBtn').addEventListener('click', checkout);
  document.getElementById('clearCartBtn').addEventListener('click', clearCart);

  
  document.getElementById('cartModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeCart();
  });

  
  document.getElementById('cartContent').addEventListener('click', handleCartPanelClick);

  
  const toggleFormBtn = document.getElementById('toggleFormBtn');
  if (toggleFormBtn) toggleFormBtn.addEventListener('click', toggleForm);

  const submitProductBtn = document.getElementById('submitProductBtn');
  if (submitProductBtn) submitProductBtn.addEventListener('click', submitProduct);

  const cancelFormBtn = document.getElementById('cancelFormBtn');
  if (cancelFormBtn) cancelFormBtn.addEventListener('click', closeForm);

  const productsGrid = document.getElementById('productsGrid');
  if (productsGrid) productsGrid.addEventListener('click', handleProductsGridClick);

  
  const cNameField  = document.getElementById('cf-name');
  const cEmailField = document.getElementById('cf-email');
  const cMsgField   = document.getElementById('cf-msg');

  if (!cNameField || !cEmailField || !cMsgField) return; 

  const cName  = document.getElementById('cName');
  const cEmail = document.getElementById('cEmail');
  const cMsg   = document.getElementById('cMsg');

  cName.addEventListener('input', () => validateContact('name'));
  cName.addEventListener('blur',  () => validateContact('name'));

  cEmail.addEventListener('input', () => validateContact('email'));
  cEmail.addEventListener('blur',  () => validateContact('email'));

  cMsg.addEventListener('input', () => validateContact('msg'));
  cMsg.addEventListener('blur',  () => validateContact('msg'));

  document.getElementById('sendBtn').addEventListener('click', submitContact);
  document.getElementById('resetContactBtn').addEventListener('click', resetContact);

  
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.getElementById('cartModal').classList.contains('open')) {
      closeCart();
    }
  });
});