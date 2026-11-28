(() => {
  'use strict';

  const CATEGORIES = [
    { id: 'all', name: 'All Medicines', icon: 'grid' },
    { id: 'pain-fever', name: 'Pain & Fever', icon: 'pill' },
    { id: 'cold-allergy', name: 'Cold & Allergy', icon: 'droplet' },
    { id: 'vitamins', name: 'Vitamins & Wellness', icon: 'sun' },
    { id: 'diabetes-heart', name: 'Diabetes & Heart', icon: 'heart' },
    { id: 'digestive', name: 'Digestive Health', icon: 'shield' },
    { id: 'first-aid', name: 'First Aid & Devices', icon: 'kit' }
  ];

  const PRODUCTS = [
    {
      id: 'mz-101',
      name: 'Dolo-650 Paracetamol Tablets',
      category: 'pain-fever',
      categoryLabel: 'Pain & Fever',
      salt: 'Paracetamol IP 650 mg',
      pack: 'Strip of 15 tablets',
      manufacturer: 'Micro Labs Ltd',
      rxRequired: false,
      price: 30,
      mrp: 35,
      rating: 4.9,
      keywords: 'fever headache body pain paracetamol analgesic',
      usage: 'Take 1 tablet every 6–8 hours after food or as directed by a physician. Do not exceed 4 tablets in 24 hours.',
      safety: 'Avoid alcohol while taking paracetamol; consult a doctor if fever persists beyond 3 days.'
    },
    {
      id: 'mz-102',
      name: 'Combiflam Pain Relief Gel',
      category: 'pain-fever',
      categoryLabel: 'Pain & Fever',
      salt: 'Diclofenac Diethylamine 1.16% + Menthol',
      pack: 'Tube of 30 g',
      manufacturer: 'Sanofi Consumer Healthcare',
      rxRequired: false,
      price: 118,
      mrp: 140,
      rating: 4.7,
      keywords: 'sprain muscle pain joint backache topical gel',
      usage: 'Apply a thin layer gently onto the affected area 3–4 times daily for external relief.',
      safety: 'For external use only. Do not apply on open wounds, cuts, or irritated skin.'
    },
    {
      id: 'mz-103',
      name: 'Cetirizine 10mg Allergy Relief',
      category: 'cold-allergy',
      categoryLabel: 'Cold & Allergy',
      salt: 'Cetirizine Hydrochloride IP 10 mg',
      pack: 'Strip of 10 tablets',
      manufacturer: 'Cipla Ltd',
      rxRequired: false,
      price: 22,
      mrp: 28,
      rating: 4.8,
      keywords: 'allergy sneezing runny nose itching hives antihistamine',
      usage: 'Take 1 tablet once daily, preferably in the evening, with water.',
      safety: 'May cause mild drowsiness in some individuals; avoid driving if affected.'
    },
    {
      id: 'mz-104',
      name: 'Benadryl Cough & Throat Syrup',
      category: 'cold-allergy',
      categoryLabel: 'Cold & Allergy',
      salt: 'Diphenhydramine + Ammonium Chloride',
      pack: 'Bottle of 150 ml',
      manufacturer: 'Kenvue Healthcare',
      rxRequired: false,
      price: 132,
      mrp: 155,
      rating: 4.6,
      keywords: 'cough cold sore throat congestion syrup',
      usage: 'Adults: 10 ml (2 teaspoons) every 6 hours using the measuring cap.',
      safety: 'Shake well before use. Keep out of reach of children.'
    },
    {
      id: 'mz-105',
      name: 'Shelcal 500 Calcium + Vitamin D3',
      category: 'vitamins',
      categoryLabel: 'Vitamins & Wellness',
      salt: 'Elemental Calcium 500 mg + Cholecalciferol 250 IU',
      pack: 'Strip of 15 tablets',
      manufacturer: 'Torrent Pharmaceuticals',
      rxRequired: false,
      price: 126,
      mrp: 145,
      rating: 4.9,
      keywords: 'calcium vitamin d3 bone strength supplement immunity',
      usage: 'Take 1 tablet daily after a meal for optimal calcium absorption.',
      safety: 'Consult your physician if you have kidney stones or hypercalcemia.'
    },
    {
      id: 'mz-106',
      name: 'Neurobion Forte Vitamin B-Complex',
      category: 'vitamins',
      categoryLabel: 'Vitamins & Wellness',
      salt: 'Vitamin B1 + B6 + B12',
      pack: 'Strip of 30 tablets',
      manufacturer: 'Procter & Gamble Health',
      rxRequired: false,
      price: 42,
      mrp: 48,
      rating: 4.8,
      keywords: 'vitamin b12 energy fatigue nerve health multivitamin',
      usage: 'Take 1 tablet once daily with water, or as advised by your doctor.',
      safety: 'Store in a cool, dry place away from direct sunlight.'
    },
    {
      id: 'mz-107',
      name: 'Glycomet-GP 1 Extended Release',
      category: 'diabetes-heart',
      categoryLabel: 'Diabetes & Heart',
      salt: 'Glimepiride 1 mg + Metformin SR 500 mg',
      pack: 'Strip of 15 tablets',
      manufacturer: 'USV Pvt Ltd',
      rxRequired: true,
      price: 148,
      mrp: 175,
      rating: 4.8,
      keywords: 'diabetes blood sugar metformin glimepiride rx',
      usage: 'Swallow whole with breakfast or first main meal as prescribed by your physician.',
      safety: 'Prescription medicine. Monitor blood glucose regularly and never skip meals after dosing.'
    },
    {
      id: 'mz-108',
      name: 'Telma 40 Blood Pressure Tablets',
      category: 'diabetes-heart',
      categoryLabel: 'Diabetes & Heart',
      salt: 'Telmisartan IP 40 mg',
      pack: 'Strip of 15 tablets',
      manufacturer: 'Glenmark Pharmaceuticals',
      rxRequired: true,
      price: 215,
      mrp: 252,
      rating: 4.9,
      keywords: 'hypertension blood pressure heart care telmisartan rx',
      usage: 'Take 1 tablet daily at the same time each day, strictly as prescribed.',
      safety: 'Prescription only. Do not discontinue abruptly without consulting your cardiologist.'
    },
    {
      id: 'mz-109',
      name: 'Pan-D Gastro-Resistant Capsules',
      category: 'digestive',
      categoryLabel: 'Digestive Health',
      salt: 'Pantoprazole 40 mg + Domperidone SR 30 mg',
      pack: 'Strip of 15 capsules',
      manufacturer: 'Alkem Laboratories',
      rxRequired: true,
      price: 182,
      mrp: 215,
      rating: 4.8,
      keywords: 'acidity gastritis heartburn reflux stomach pain rx',
      usage: 'Take 1 capsule on an empty stomach 30–45 minutes before breakfast.',
      safety: 'Prescription required. Swallow whole; do not crush or chew the capsule.'
    },
    {
      id: 'mz-110',
      name: 'Electral WHO ORS Hydration Pack',
      category: 'digestive',
      categoryLabel: 'Digestive Health',
      salt: 'Oral Rehydration Salts IP (21.8 g)',
      pack: 'Pack of 5 sachets',
      manufacturer: 'FDC Limited',
      rxRequired: false,
      price: 98,
      mrp: 110,
      rating: 4.9,
      keywords: 'ors dehydration electrolytes diarrhea summer hydration',
      usage: 'Dissolve entire contents of 1 sachet in 1 litre of clean drinking water and consume within 24 hours.',
      safety: 'Do not boil the solution after mixing.'
    },
    {
      id: 'mz-111',
      name: 'Dr. Morepen Digital Thermometer',
      category: 'first-aid',
      categoryLabel: 'First Aid & Devices',
      salt: 'Flexible Tip Clinical Digital Probe',
      pack: '1 Unit with Storage Case',
      manufacturer: 'Morepen Laboratories',
      rxRequired: false,
      price: 199,
      mrp: 250,
      rating: 4.7,
      keywords: 'thermometer fever check device medical first aid',
      usage: 'Press power button, place tip gently under tongue or underarm until beep sounds (~60 seconds).',
      safety: 'Clean probe with alcohol swab before and after each use.'
    },
    {
      id: 'mz-112',
      name: 'MediZone Complete First-Aid Kit',
      category: 'first-aid',
      categoryLabel: 'First Aid & Devices',
      salt: 'Antiseptic Solution, Gauze, Crepe Bandage & Plasters',
      pack: '24-Piece Compact Box',
      manufacturer: 'MediZone Care',
      rxRequired: false,
      price: 349,
      mrp: 425,
      rating: 4.8,
      keywords: 'first aid bandage antiseptic plaster emergency home kit',
      usage: 'Clean minor cuts with antiseptic wipes before applying sterile dressing or adhesive bandage.',
      safety: 'Seek immediate medical care for deep wounds or severe burns.'
    }
  ];

  const PROMO_CODES = {
    MEDI10: { type: 'percent', value: 10, label: '10% off order subtotal' },
    HEALTH50: { type: 'flat', value: 50, label: 'Flat ₹50 off' }
  };

  const state = {
    view: 'shop',
    category: 'all',
    rxFilter: 'all',
    sortBy: 'featured',
    searchQuery: '',
    promoCode: '',
    cart: loadCart()
  };

  function loadCart() {
    try {
      const raw = localStorage.getItem('medizone_cart_v1');
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem('medizone_cart_v1', JSON.stringify(state.cart));
    } catch {
      // Storage disabled
    }
  }

  function formatINR(amount) {
    return `\u20B9${Number(amount).toFixed(2).replace(/\.00$/, '')}`;
  }

  function formatINRDecimal(amount) {
    return `\u20B9${Number(amount).toFixed(2)}`;
  }

  function announce(msg) {
    const el = document.getElementById('live-announcer');
    if (el) {
      el.textContent = '';
      requestAnimationFrame(() => {
        el.textContent = msg;
      });
    }
  }

  function getCategorySvg(iconType) {
    const paths = {
      grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
      pill: '<path d="M10.5 20.5l10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z"/><path d="M8.5 8.5l7 7"/>',
      droplet: '<path d="M12 2.5s6 6.8 6 11a6 6 0 1 1-12 0c0-4.2 6-11 6-11z"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
      heart: '<path d="M12 20.5s-7.5-4.7-9.2-9.1C1.4 7.7 4.2 4 7.8 4c2 0 3.5 1 4.2 2.3C12.7 5 14.2 4 16.2 4c3.6 0 6.4 3.7 5 7.4-1.7 4.4-9.2 9.1-9.2 9.1z"/>',
      shield: '<path d="M12 2.5l7 3.5v5.5c0 4.8-3 8.8-7 10-4-1.2-7-5.2-7-10V6l7-3.5z"/><path d="M9.5 12h5M12 9.5v5"/>',
      kit: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M12 10.5v6M9 13.5h6"/>'
    };
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[iconType] || paths.pill}</svg>`;
  }

  function getProductArtSvg(category) {
    const iconMap = {
      'pain-fever': 'pill',
      'cold-allergy': 'droplet',
      'vitamins': 'sun',
      'diabetes-heart': 'heart',
      'digestive': 'shield',
      'first-aid': 'kit'
    };
    return getCategorySvg(iconMap[category] || 'pill');
  }

  // ==================== CART CALCULATIONS ====================
  function getCartDetails() {
    const items = state.cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return null;
        return {
          ...product,
          qty: entry.qty,
          lineTotal: product.price * entry.qty,
          lineMrp: product.mrp * entry.qty
        };
      })
      .filter(Boolean);

    const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const mrpTotal = items.reduce((sum, item) => sum + item.lineMrp, 0);
    const mrpSavings = Math.max(0, mrpTotal - subtotal);

    let promoDiscount = 0;
    const promo = PROMO_CODES[state.promoCode];
    if (promo && subtotal > 0) {
      promoDiscount = promo.type === 'percent'
        ? Math.round((subtotal * promo.value) / 100)
        : Math.min(subtotal, promo.value);
    }

    const discountedSubtotal = Math.max(0, subtotal - promoDiscount);
    const deliveryFee = items.length === 0 ? 0 : discountedSubtotal >= 499 ? 0 : 40;
    const totalPayable = discountedSubtotal + deliveryFee;
    const hasRxItems = items.some((item) => item.rxRequired);

    return {
      items,
      totalQty,
      subtotal,
      mrpSavings,
      promoDiscount,
      deliveryFee,
      totalPayable,
      hasRxItems
    };
  }

  function addToCart(productId, delta = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += delta;
      if (existing.qty <= 0) {
        state.cart = state.cart.filter((item) => item.id !== productId);
      }
    } else if (delta > 0) {
      state.cart.push({ id: productId, qty: delta });
    }

    saveCart();
    updateAllViews();
    announce(`${product.name} cart quantity updated.`);
  }

  function removeFromCart(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    state.cart = state.cart.filter((item) => item.id !== productId);
    saveCart();
    updateAllViews();
    if (product) announce(`Removed ${product.name} from cart.`);
  }

  // ==================== VIEW SWITCHING ====================
  function setView(viewName) {
    state.view = viewName;

    const views = ['shop', 'cart', 'checkout', 'order-confirmed'];
    views.forEach((v) => {
      const el = document.getElementById(`${v}-view`);
      if (el) el.hidden = v !== viewName;
    });

    document.querySelectorAll('.nav-link[data-view-target]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.viewTarget === viewName);
    });

    if (viewName === 'cart') renderCartView();
    if (viewName === 'checkout') renderCheckoutView();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== RENDER CATEGORIES ====================
  function renderCategories() {
    const container = document.getElementById('category-cards');
    container.innerHTML = '';

    CATEGORIES.forEach((cat) => {
      const count = cat.id === 'all'
        ? PRODUCTS.length
        : PRODUCTS.filter((p) => p.category === cat.id).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `category-card${state.category === cat.id ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(state.category === cat.id));
      btn.innerHTML = `
        <span class="cat-icon">${getCategorySvg(cat.icon)}</span>
        <span class="cat-name">${cat.name}</span>
        <span class="cat-count">${count} item${count === 1 ? '' : 's'}</span>
      `;
      btn.addEventListener('click', () => {
        state.category = cat.id;
        renderCategories();
        renderProducts();
        document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      container.appendChild(btn);
    });
  }

  // ==================== FILTER & RENDER PRODUCTS ====================
  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (state.rxFilter === 'otc' && p.rxRequired) return false;
      if (state.rxFilter === 'rx' && !p.rxRequired) return false;
      if (q) {
        const hay = `${p.name} ${p.salt} ${p.categoryLabel} ${p.keywords} ${p.manufacturer}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sortBy === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'rating-desc') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }

  function renderProducts() {
    const grid = document.getElementById('product-grid');
    const emptyEl = document.getElementById('empty-catalog-state');
    const metaEl = document.getElementById('results-meta');

    const items = getFilteredProducts();
    grid.innerHTML = '';

    const activeCatObj = CATEGORIES.find((c) => c.id === state.category);
    const catText = activeCatObj && state.category !== 'all' ? ` in ${activeCatObj.name}` : '';
    const searchText = state.searchQuery.trim() ? ` matching "${state.searchQuery.trim()}"` : '';
    metaEl.textContent = `Showing ${items.length} product${items.length === 1 ? '' : 's'}${catText}${searchText}`;

    if (items.length === 0) {
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;

    items.forEach((p) => {
      const discountPct = Math.round(((p.mrp - p.price) / p.mrp) * 100);
      const inCart = state.cart.find((c) => c.id === p.id);

      const card = document.createElement('article');
      card.className = 'product-card';

      card.innerHTML = `
        <div class="product-visual" style="color: var(--teal);">
          <span class="${p.rxRequired ? 'rx-badge' : 'otc-badge'}">${p.rxRequired ? 'Rx Required' : 'OTC'}</span>
          <span class="discount-badge">${discountPct}% OFF</span>
          ${getProductArtSvg(p.category)}
        </div>
        <div>
          <span class="product-cat-label">${p.categoryLabel}</span>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-salt">${p.salt}</p>
        </div>
        <div class="product-meta-row">
          <span>${p.pack}</span>
          <span class="rating-pill" aria-label="Rated ${p.rating} out of 5">&#9733; ${p.rating}</span>
        </div>
        <div class="product-footer">
          <div class="price-row-card">
            <span class="price-now">${formatINR(p.price)}</span>
            <span class="price-mrp">${formatINR(p.mrp)}</span>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-outline btn-sm details-btn">Details</button>
            <button type="button" class="btn btn-primary btn-sm add-cart-btn">
              ${inCart ? `In Cart (${inCart.qty}) &plus;` : 'Add to Cart'}
            </button>
          </div>
        </div>
      `;

      card.querySelector('.details-btn').addEventListener('click', () => openProductModal(p));
      card.querySelector('.add-cart-btn').addEventListener('click', () => addToCart(p.id, 1));
      grid.appendChild(card);
    });
  }

  // ==================== PRODUCT MODAL ====================
  function openProductModal(product) {
    const dialog = document.getElementById('product-modal');
    const title = document.getElementById('modal-product-title');
    const body = document.getElementById('product-modal-body');

    title.textContent = product.name;
    body.innerHTML = `
      <div class="modal-detail-grid">
        <div class="detail-tags">
          <span class="detail-tag">${product.categoryLabel}</span>
          <span class="detail-tag">${product.rxRequired ? 'Prescription Required (Rx)' : 'Over-the-Counter (OTC)'}</span>
          <span class="detail-tag">${product.pack}</span>
          <span class="detail-tag">Mfr: ${product.manufacturer}</span>
        </div>
        <p><strong>Composition / Active Salt:</strong> ${product.salt}</p>
        <div class="price-row-card">
          <span class="price-now">${formatINR(product.price)}</span>
          <span class="price-mrp">${formatINR(product.mrp)}</span>
        </div>
        <div>
          <strong>Dosage &amp; Usage:</strong>
          <ul class="detail-list">
            <li>${product.usage}</li>
            <li>${product.safety}</li>
          </ul>
        </div>
        <button type="button" class="btn btn-primary btn-block" id="modal-add-btn">Add to Cart &mdash; ${formatINR(product.price)}</button>
      </div>
    `;

    body.querySelector('#modal-add-btn').addEventListener('click', () => {
      addToCart(product.id, 1);
      dialog.close();
    });

    dialog.showModal();
  }

  // ==================== QUICK CART MODAL ====================
  function openCartModal() {
    const dialog = document.getElementById('cart-modal');
    const body = document.getElementById('cart-modal-body');
    const details = getCartDetails();

    if (details.items.length === 0) {
      body.innerHTML = `
        <p>Your cart is currently empty. Add medicines from the catalog to preview them here.</p>
        <button type="button" class="btn btn-primary btn-block" id="modal-browse-btn">Browse Medicines</button>
      `;
      body.querySelector('#modal-browse-btn').addEventListener('click', () => {
        dialog.close();
        setView('shop');
      });
    } else {
      const listHtml = details.items
        .map((item) => `
          <li style="display:flex;justify-content:space-between;align-items:center;padding:0.55rem 0;border-bottom:1px solid var(--border);gap:0.75rem;">
            <div>
              <strong>${item.name}</strong>
              <div style="font-size:0.82rem;color:var(--muted);">Qty: ${item.qty} &times; ${formatINR(item.price)}</div>
            </div>
            <strong>${formatINR(item.lineTotal)}</strong>
          </li>
        `)
        .join('');

      body.innerHTML = `
        <ul style="list-style:none;margin:0 0 1rem;padding:0;">${listHtml}</ul>
        <div style="display:flex;justify-content:space-between;font-weight:800;font-size:1.05rem;margin-bottom:1rem;">
          <span>Total Payable (incl. delivery)</span>
          <span>${formatINRDecimal(details.totalPayable)}</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">
          <button type="button" class="btn btn-outline" id="modal-full-cart-btn">Edit Cart</button>
          <button type="button" class="btn btn-primary" id="modal-checkout-btn">Checkout</button>
        </div>
      `;

      body.querySelector('#modal-full-cart-btn').addEventListener('click', () => {
        dialog.close();
        setView('cart');
      });
      body.querySelector('#modal-checkout-btn').addEventListener('click', () => {
        dialog.close();
        setView('checkout');
      });
    }

    dialog.showModal();
  }

  // ==================== CART PAGE ====================
  function renderCartView() {
    const details = getCartDetails();
    const list = document.getElementById('cart-page-list');
    const filledLayout = document.getElementById('cart-filled-layout');
    const emptyState = document.getElementById('cart-empty-state');
    const subtitle = document.getElementById('cart-page-subtitle');

    subtitle.textContent = `${details.totalQty} item${details.totalQty === 1 ? '' : 's'} in cart`;

    if (details.items.length === 0) {
      filledLayout.hidden = true;
      emptyState.hidden = false;
      return;
    }

    filledLayout.hidden = false;
    emptyState.hidden = true;
    list.innerHTML = '';

    details.items.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'cart-item';
      li.innerHTML = `
        <div class="cart-thumb" style="color: var(--teal);">${getProductArtSvg(item.category)}</div>
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <p>${item.salt} &bull; ${item.pack}</p>
          <div>
            <strong>${formatINR(item.price)}</strong>
            <span class="price-mrp">${formatINR(item.mrp)}</span>
            ${item.rxRequired ? '<span class="detail-tag" style="margin-left:0.4rem;">Rx</span>' : ''}
          </div>
        </div>
        <div class="cart-item-controls">
          <strong>${formatINR(item.lineTotal)}</strong>
          <div class="qty-stepper" aria-label="Quantity for ${item.name}">
            <button type="button" class="qty-dec" aria-label="Decrease quantity">&minus;</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-inc" aria-label="Increase quantity">&plus;</button>
          </div>
          <button type="button" class="remove-btn">Remove</button>
        </div>
      `;

      li.querySelector('.qty-dec').addEventListener('click', () => addToCart(item.id, -1));
      li.querySelector('.qty-inc').addEventListener('click', () => addToCart(item.id, 1));
      li.querySelector('.remove-btn').addEventListener('click', () => removeFromCart(item.id));
      list.appendChild(li);
    });

    document.getElementById('summary-subtotal').textContent = formatINRDecimal(details.subtotal);
    document.getElementById('summary-mrp-savings').textContent = `-${formatINRDecimal(details.mrpSavings)}`;

    const promoRow = document.getElementById('promo-discount-row');
    if (details.promoDiscount > 0) {
      promoRow.hidden = false;
      document.getElementById('applied-promo-code').textContent = state.promoCode;
      document.getElementById('summary-promo-discount').textContent = `-${formatINRDecimal(details.promoDiscount)}`;
    } else {
      promoRow.hidden = true;
    }

    document.getElementById('summary-delivery').textContent = details.deliveryFee === 0 ? 'FREE' : formatINRDecimal(details.deliveryFee);
    document.getElementById('summary-total').textContent = formatINRDecimal(details.totalPayable);

    const nudgeEl = document.getElementById('delivery-nudge');
    const netSub = Math.max(0, details.subtotal - details.promoDiscount);
    if (details.deliveryFee === 0) {
      nudgeEl.textContent = 'You unlocked FREE express delivery on this order!';
    } else {
      nudgeEl.textContent = `Add ${formatINR(499 - netSub)} more for FREE express delivery.`;
    }
  }

  // ==================== CHECKOUT PAGE ====================
  function renderCheckoutView() {
    const details = getCartDetails();
    const guard = document.getElementById('checkout-empty-guard');
    const layout = document.getElementById('checkout-main-layout');

    if (details.items.length === 0) {
      guard.hidden = false;
      layout.hidden = true;
      return;
    }

    guard.hidden = true;
    layout.hidden = false;

    const rxCard = document.getElementById('rx-verification-card');
    const paymentLegend = document.getElementById('payment-legend');
    const rxConfirm = document.getElementById('rx-confirm');

    rxCard.hidden = !details.hasRxItems;
    rxConfirm.required = details.hasRxItems;
    paymentLegend.textContent = details.hasRxItems ? '3. Payment Method' : '2. Payment Method';

    const miniList = document.getElementById('checkout-mini-list');
    miniList.innerHTML = '';
    details.items.forEach((item) => {
      const li = document.createElement('li');
      const left = document.createElement('span');
      left.textContent = `${item.name} \u00D7 ${item.qty}`;
      const right = document.createElement('strong');
      right.textContent = formatINR(item.lineTotal);
      li.append(left, right);
      miniList.appendChild(li);
    });

    document.getElementById('checkout-subtotal').textContent = formatINRDecimal(details.subtotal);
    const promoRow = document.getElementById('checkout-promo-row');
    if (details.promoDiscount > 0) {
      promoRow.hidden = false;
      document.getElementById('checkout-promo-val').textContent = `-${formatINRDecimal(details.promoDiscount)}`;
    } else {
      promoRow.hidden = true;
    }
    document.getElementById('checkout-delivery').textContent = details.deliveryFee === 0 ? 'FREE' : formatINRDecimal(details.deliveryFee);
    document.getElementById('checkout-total').textContent = formatINRDecimal(details.totalPayable);
    document.getElementById('place-order-btn').textContent = `Place Order \u2022 ${formatINRDecimal(details.totalPayable)}`;
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const details = getCartDetails();
    if (details.items.length === 0) return;

    const errorSummary = document.getElementById('checkout-error-summary');
    errorSummary.hidden = true;
    errorSummary.innerHTML = '';

    const validators = [
      {
        input: document.getElementById('customer-name'),
        errEl: document.getElementById('name-err'),
        check: (el) => el.value.trim().length >= 2 ? '' : 'Please enter your full name (at least 2 characters).'
      },
      {
        input: document.getElementById('customer-email'),
        errEl: document.getElementById('email-err'),
        check: (el) => el.validity.valid && el.value.trim() ? '' : 'Please enter a valid email address.'
      },
      {
        input: document.getElementById('customer-phone'),
        errEl: document.getElementById('phone-err'),
        check: (el) => /^[0-9+\-\s]{10,15}$/.test(el.value.trim()) ? '' : 'Please enter a valid 10-digit mobile number.'
      },
      {
        input: document.getElementById('delivery-address'),
        errEl: document.getElementById('address-err'),
        check: (el) => el.value.trim().length >= 10 ? '' : 'Please provide a complete delivery address (at least 10 characters).'
      },
      {
        input: document.getElementById('postal-code'),
        errEl: document.getElementById('pin-err'),
        check: (el) => (!el.value.trim() || /^\d{6}$/.test(el.value.trim())) ? '' : 'PIN code must be 6 digits if provided.'
      }
    ];

    if (details.hasRxItems) {
      validators.push({
        input: document.getElementById('rx-confirm'),
        errEl: document.getElementById('rx-err'),
        check: (el) => el.checked ? '' : 'Please confirm you hold a valid prescription for Rx items.'
      });
    } else {
      document.getElementById('rx-err').textContent = '';
    }

    let firstInvalid = null;
    const errorMessages = [];

    validators.forEach(({ input, errEl, check }) => {
      const message = check(input);
      errEl.textContent = message;
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        errorMessages.push(message);
        if (!firstInvalid) firstInvalid = input;
      } else {
        input.removeAttribute('aria-invalid');
      }
    });

    if (firstInvalid) {
      errorSummary.hidden = false;
      errorSummary.textContent = `Please correct ${errorMessages.length} field${errorMessages.length > 1 ? 's' : ''} below before placing your order.`;
      firstInvalid.focus();
      return;
    }

    // Success: create receipt
    const formData = new FormData(form);
    const customerName = String(formData.get('full_name') || '').trim();
    const paymentMethod = String(formData.get('payment_method') || 'UPI / Instant QR');
    const slot = formData.get('delivery_slot') === 'express' ? 'Express Slot (3–4 hrs)' : 'Standard Delivery (Within 24 hrs)';
    const orderId = `MZ-${Math.floor(100000 + Math.random() * 900000)}`;

    document.getElementById('confirmation-message').textContent =
      `Thank you, ${customerName}! Your MediZone order (${orderId}) has been placed successfully.`;

    const receiptBox = document.getElementById('receipt-details');
    receiptBox.innerHTML = '';

    const rows = [
      ['Order ID', orderId],
      ['Items Ordered', `${details.totalQty} item(s)`],
      ['Payment Method', paymentMethod],
      ['Delivery Window', slot],
      ['Total Paid', formatINRDecimal(details.totalPayable)]
    ];

    rows.forEach(([label, val]) => {
      const p = document.createElement('p');
      p.style.display = 'flex';
      p.style.justifyContent = 'space-between';
      p.style.margin = '0.35rem 0';
      const k = document.createElement('span');
      k.textContent = label;
      const v = document.createElement('strong');
      v.textContent = val;
      p.append(k, v);
      receiptBox.appendChild(p);
    });

    state.cart = [];
    state.promoCode = '';
    saveCart();
    form.reset();
    updateAllViews();
    setView('order-confirmed');
    announce(`Order ${orderId} confirmed!`);
  }

  // ==================== HEADER & SHARED UPDATES ====================
  function updateHeaderBadges() {
    const details = getCartDetails();
    document.getElementById('nav-cart-count').textContent = String(details.totalQty);
    document.getElementById('drawer-cart-total').textContent = formatINR(details.totalPayable);
  }

  function updateAllViews() {
    updateHeaderBadges();
    renderProducts();
    if (state.view === 'cart') renderCartView();
    if (state.view === 'checkout') renderCheckoutView();
  }

  // ==================== DIALOG LIGHT-DISMISS FALLBACK ====================
  function attachDialogFallbacks() {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => {
          pressedOutside = isOutside(e, dialog);
        });
        dialog.addEventListener('pointerup', (e) => {
          if (pressedOutside && isOutside(e, dialog)) dialog.close();
        });
      }
    }
  }

  // ==================== INIT & EVENT LISTENERS ====================
  function init() {
    document.getElementById('stat-product-count').textContent = String(PRODUCTS.length);

    renderCategories();
    updateAllViews();
    attachDialogFallbacks();

    // Navigation buttons
    document.querySelectorAll('[data-view-target]').forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.viewTarget));
    });

    document.getElementById('brand-home').addEventListener('click', (e) => {
      e.preventDefault();
      setView('shop');
    });

    // Search form
    const searchInput = document.getElementById('medicine-search');
    const clearSearchBtn = document.getElementById('clear-search-btn');

    searchInput.addEventListener('input', () => {
      state.searchQuery = searchInput.value;
      clearSearchBtn.hidden = searchInput.value.length === 0;
      if (state.view !== 'shop') setView('shop');
      renderProducts();
    });

    document.getElementById('search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.searchQuery = searchInput.value;
      if (state.view !== 'shop') setView('shop');
      renderProducts();
      document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.searchQuery = '';
      clearSearchBtn.hidden = true;
      renderProducts();
      searchInput.focus();
    });

    // Hero shortcut
    document.getElementById('hero-vitamins-btn').addEventListener('click', () => {
      state.category = 'vitamins';
      renderCategories();
      renderProducts();
      document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Reset filters
    const resetAllFilters = () => {
      state.category = 'all';
      state.rxFilter = 'all';
      state.searchQuery = '';
      state.sortBy = 'featured';
      searchInput.value = '';
      clearSearchBtn.hidden = true;
      document.getElementById('sort-select').value = 'featured';
      document.querySelectorAll('.type-filter .chip').forEach((c) => {
        c.classList.toggle('is-active', c.dataset.rxFilter === 'all');
      });
      renderCategories();
      renderProducts();
    };

    document.getElementById('reset-filters-btn').addEventListener('click', resetAllFilters);
    document.getElementById('empty-reset-btn').addEventListener('click', resetAllFilters);

    // Rx / OTC filter chips
    document.querySelectorAll('.type-filter .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.rxFilter = chip.dataset.rxFilter;
        document.querySelectorAll('.type-filter .chip').forEach((c) => c.classList.remove('is-active'));
        chip.classList.add('is-active');
        renderProducts();
      });
    });

    // Sort select
    document.getElementById('sort-select').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderProducts();
    });

    // Modals
    document.getElementById('open-cart-drawer-btn').addEventListener('click', openCartModal);
    document.getElementById('close-product-modal-btn').addEventListener('click', () => {
      document.getElementById('product-modal').close();
    });
    document.getElementById('close-cart-modal-btn').addEventListener('click', () => {
      document.getElementById('cart-modal').close();
    });

    // Promo code
    document.getElementById('promo-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('promo-input');
      const feedback = document.getElementById('promo-feedback');
      const code = input.value.trim().toUpperCase();

      if (!code) {
        state.promoCode = '';
        feedback.textContent = 'Enter MEDI10 or HEALTH50 to apply a discount.';
        feedback.classList.add('is-error');
        renderCartView();
        return;
      }

      if (PROMO_CODES[code]) {
        state.promoCode = code;
        feedback.textContent = `Applied ${code}: ${PROMO_CODES[code].label}`;
        feedback.classList.remove('is-error');
        renderCartView();
      } else {
        feedback.textContent = `Code "${code}" not recognized. Try MEDI10 or HEALTH50.`;
        feedback.classList.add('is-error');
      }
    });

    // Checkout button & form
    document.getElementById('proceed-checkout-btn').addEventListener('click', () => setView('checkout'));
    document.getElementById('checkout-form').addEventListener('submit', handleCheckoutSubmit);
    document.getElementById('continue-after-order-btn').addEventListener('click', () => setView('shop'));
  }

  document.addEventListener('DOMContentLoaded', init);
})();
