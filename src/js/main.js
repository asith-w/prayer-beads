import config from '../data/config.json';
import products from '../data/products.json';

/* -------------------------------------------------------------------------
   Asset Resolution (Vite bundles local images & prefixes `base` safely)
   ------------------------------------------------------------------------- */
const imageModules = import.meta.glob('../assets/images/*', {
  eager: true,
  import: 'default',
});

const imageMap = Object.entries(imageModules).reduce((acc, [path, url]) => {
  const filename = path.split('/').pop();
  acc[filename] = url;
  return acc;
}, {});

function resolveImage(imagePath) {
  if (!imagePath) return '';
  if (/^https?:\/\//i.test(imagePath) || imagePath.startsWith('data:')) {
    return imagePath;
  }
  const filename = imagePath.split('/').pop();
  return imageMap[filename] || imagePath;
}

/* -------------------------------------------------------------------------
   Helpers
   ------------------------------------------------------------------------- */
const WHATSAPP_ICON = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.82 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.14.11-1.83-.11-.42-.14-.97-.32-1.66-.62-2.93-1.26-4.84-4.21-4.98-4.4-.15-.2-1.19-1.58-1.19-3.02 0-1.43.75-2.14 1.02-2.43.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.25.6.85 2.06.92 2.21.08.15.13.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.15.2-.3.39-.25.66-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.08.13.08.72-.16 1.4Z"/>
  </svg>
`;

const escapeHtml = (str) =>
  String(str ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));

const formatCurrency = (amount, currency = config.currencySymbol || config.currency) =>
  `${currency} ${Number(amount).toLocaleString('en-LK')}`;

const buildWhatsAppUrl = (text) =>
  `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}`;

const interpolateTemplate = (template, vars) =>
  template.replace(/\{(\w+)\}/g, (_, key) => (vars[key] !== undefined ? String(vars[key]) : ''));

const getProductSizePrices = (product) => {
  if (product.sizePrices && Object.keys(product.sizePrices).length > 0) {
    return product.sizePrices;
  }
  const fallbackSize = product.size || config.defaultSize || '8mm';
  return { [fallbackSize]: product.price };
};

const getProductPrice = (product, size) => {
  const sizePrices = getProductSizePrices(product);
  return sizePrices[size] ?? product.price;
};

/* -------------------------------------------------------------------------
   State
   ------------------------------------------------------------------------- */
const selectedSizes = {};
products.forEach((p) => {
  const sizeKeys = Object.keys(getProductSizePrices(p));
  selectedSizes[p.id] = sizeKeys.includes(p.size) ? p.size : sizeKeys[0];
});

const filterState = {
  category: 'All',
  size: 'All',
};

const orderState = {
  productId: null,
  size: config.defaultSize || '8mm',
  qty: 1,
  zoneId: config.deliveryZones[0]?.id ?? '',
  lastFocusedEl: null,
};

/* -------------------------------------------------------------------------
   Preloader
   ------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('page-preloader');
  if (!preloader) return;
  let dismissed = false;

  const hidePreloader = () => {
    if (dismissed) return;
    dismissed = true;
    preloader.classList.add('is-hidden');
    window.setTimeout(() => {
      if (preloader.parentNode) preloader.style.display = 'none';
    }, 480);
  };

  if (document.readyState === 'interactive' || document.readyState === 'complete') {
    window.requestAnimationFrame(hidePreloader);
  } else {
    document.addEventListener('DOMContentLoaded', hidePreloader, { once: true });
    window.addEventListener('load', hidePreloader, { once: true });
  }

  window.setTimeout(hidePreloader, config.preloaderMaxMs || 1500);
}

/* -------------------------------------------------------------------------
   Mobile Navigation Menu Toggle
   ------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const panel = document.getElementById('mobile-nav-panel');
  if (!toggleBtn || !panel) return;

  const setOpen = (open) => {
    panel.hidden = !open;
    toggleBtn.setAttribute('aria-expanded', String(open));
  };

  toggleBtn.addEventListener('click', () => {
    setOpen(panel.hidden);
  });

  panel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      setOpen(false);
    }
  });
}

/* -------------------------------------------------------------------------
   Image Reveal & Fallback
   ------------------------------------------------------------------------- */
function handleImageLoad(img) {
  img.classList.add('is-visible');
  const wrap = img.closest('.img-skeleton');
  if (wrap) wrap.classList.add('is-loaded');
}

function handleImageError(img, title, swatchColor, beadCount = config.beadCount) {
  const wrap = img.closest('.img-skeleton');
  if (!wrap || wrap.dataset.fallbackApplied === 'true') return;
  wrap.dataset.fallbackApplied = 'true';
  wrap.classList.add('is-fallback');
  img.style.display = 'none';

  const fallback = document.createElement('div');
  fallback.className = 'img-fallback-content';
  fallback.innerHTML = `
    <svg width="52" height="52" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="29" r="19" stroke="${escapeHtml(swatchColor || '#4A5D4E')}" stroke-width="4.5" stroke-dasharray="1 6.5" stroke-linecap="round"/>
      <circle cx="32" cy="49" r="3" fill="#C5A059"/>
      <path d="M30 52L27 60H37L34 52" stroke="#C5A059" stroke-width="1.4" stroke-linejoin="round"/>
    </svg>
    <p class="img-fallback-title">${escapeHtml(title || config.storeName)}</p>
    <p class="img-fallback-sub">${escapeHtml(beadCount)} Natural Crystal Beads</p>
  `;
  wrap.appendChild(fallback);
}

function bindImageHandlers(img, title, swatch, beadCount) {
  if (!img) return;
  if (img.complete) {
    if (img.naturalWidth > 0) {
      handleImageLoad(img);
    } else {
      handleImageError(img, title, swatch, beadCount);
    }
  } else {
    img.addEventListener('load', () => handleImageLoad(img), { once: true });
    img.addEventListener('error', () => handleImageError(img, title, swatch, beadCount), { once: true });
  }
}

/* -------------------------------------------------------------------------
   Static Bindings from config.json
   ------------------------------------------------------------------------- */
function initStaticBindings() {
  document.querySelectorAll('[data-store-name]').forEach((el) => {
    el.textContent = config.storeName;
  });

  document.querySelectorAll('[data-country-label]').forEach((el) => {
    el.textContent = config.countryLabel;
  });

  document.querySelectorAll('[data-store-tagline]').forEach((el) => {
    if (config.tagline) el.textContent = config.tagline;
  });

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const footnoteEl = document.getElementById('catalog-footnote');
  if (footnoteEl && config.deliveryZones.length > 0) {
    const zoneSummary = config.deliveryZones
      .map((z) => `${z.label} +${formatCurrency(z.fee)}`)
      .join(' / ');
    footnoteEl.textContent = `Orders are placed only via WhatsApp · No card payment needed · Delivery fee applies (${zoneSummary})`;
  }

  const generalMsg = interpolateTemplate(config.generalInquiryTemplate, {
    storeName: config.storeName,
    beadCount: config.beadCount,
  });
  const bulkMsg = interpolateTemplate(config.bulkInquiryTemplate, {
    storeName: config.storeName,
    beadCount: config.beadCount,
  });

  const generalHref = buildWhatsAppUrl(generalMsg);
  ['header-whatsapp-btn', 'footer-whatsapp-link', 'floating-whatsapp-btn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = generalHref;
  });

  const craftLink = document.getElementById('craft-whatsapp-link');
  if (craftLink) craftLink.href = buildWhatsAppUrl(bulkMsg);

  const heroImg = document.getElementById('hero-image');
  if (heroImg) {
    const resolvedHero = resolveImage(config.heroImage);
    if (resolvedHero) heroImg.src = resolvedHero;
    bindImageHandlers(heroImg, 'Authentic Crystal Prayer Beads', '#4A5D4E');
  }

  const showcaseImg = document.getElementById('showcase-image');
  if (showcaseImg) {
    const resolvedShowcase = resolveImage(config.showcaseImage);
    if (resolvedShowcase) showcaseImg.src = resolvedShowcase;
    bindImageHandlers(showcaseImg, 'Natural Crystal Mala Collection', '#4A5D4E');
  }
}

/* -------------------------------------------------------------------------
   Filters (Category & Size)
   ------------------------------------------------------------------------- */
function getCategories() {
  const unique = [...new Set(products.map((p) => p.category).filter(Boolean))];
  return ['All', ...unique];
}

function getAllSizes() {
  const sizeSet = new Set();
  products.forEach((p) => {
    Object.keys(getProductSizePrices(p)).forEach((s) => sizeSet.add(s));
  });
  return ['All', ...sizeSet];
}

function getFilteredProducts() {
  return products.filter((p) => {
    const matchCategory = filterState.category === 'All' || p.category === filterState.category;
    const matchSize =
      filterState.size === 'All' ||
      Object.prototype.hasOwnProperty.call(getProductSizePrices(p), filterState.size);
    return matchCategory && matchSize;
  });
}

function renderFilters() {
  const catContainer = document.getElementById('category-filters');
  const sizeContainer = document.getElementById('size-filters');
  const resetBtn = document.getElementById('filter-reset-btn');

  if (catContainer) {
    catContainer.innerHTML = getCategories()
      .map((cat) => {
        const active = cat === filterState.category;
        return `
          <button
            type="button"
            class="filter-pill tap-press${active ? ' is-active' : ''}"
            data-filter-category="${escapeHtml(cat)}"
            aria-pressed="${active}"
          >
            ${escapeHtml(cat)}
          </button>
        `;
      })
      .join('');
  }

  if (sizeContainer) {
    sizeContainer.innerHTML = getAllSizes()
      .map((size) => {
        const active = size === filterState.size;
        const label = size === 'All' ? 'All Sizes' : size;
        return `
          <button
            type="button"
            class="filter-pill tap-press${active ? ' is-active' : ''}"
            data-filter-size="${escapeHtml(size)}"
            aria-pressed="${active}"
          >
            ${escapeHtml(label)}
          </button>
        `;
      })
      .join('');
  }

  if (catContainer) {
    catContainer.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-filter-category]');
      if (!btn) return;
      filterState.category = btn.dataset.filterCategory;
      syncFilterUI();
      renderProducts();
    });
  }

  if (sizeContainer) {
    sizeContainer.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-filter-size]');
      if (!btn) return;
      const newSize = btn.dataset.filterSize;
      filterState.size = newSize;

      // Pre-select the filtered size on matching cards for convenience
      if (newSize !== 'All') {
        products.forEach((p) => {
          if (Object.prototype.hasOwnProperty.call(getProductSizePrices(p), newSize)) {
            selectedSizes[p.id] = newSize;
          }
        });
      }

      syncFilterUI();
      renderProducts();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      filterState.category = 'All';
      filterState.size = 'All';
      syncFilterUI();
      renderProducts();
    });
  }
}

function syncFilterUI() {
  document.querySelectorAll('[data-filter-category]').forEach((btn) => {
    const active = btn.dataset.filterCategory === filterState.category;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  document.querySelectorAll('[data-filter-size]').forEach((btn) => {
    const active = btn.dataset.filterSize === filterState.size;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const resetBtn = document.getElementById('filter-reset-btn');
  if (resetBtn) {
    resetBtn.hidden = filterState.category === 'All' && filterState.size === 'All';
  }
}

/* -------------------------------------------------------------------------
   Product Grid
   ------------------------------------------------------------------------- */
function renderProducts() {
  const grid = document.getElementById('product-grid');
  const countEl = document.getElementById('filter-count');
  if (!grid) return;

  const visibleProducts = getFilteredProducts();

  if (countEl) {
    countEl.textContent = `Showing ${visibleProducts.length} of ${products.length} malas`;
  }

  if (visibleProducts.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p class="empty-state-title">No matching crystal malas</p>
        <p class="empty-state-desc">Try selecting a different category or bead size.</p>
        <button type="button" class="btn btn-outline tap-press" data-empty-reset>Show all malas</button>
      </div>
    `;
    const emptyReset = grid.querySelector('[data-empty-reset]');
    if (emptyReset) {
      emptyReset.addEventListener('click', () => {
        filterState.category = 'All';
        filterState.size = 'All';
        syncFilterUI();
        renderProducts();
      });
    }
    return;
  }

  grid.innerHTML = visibleProducts
    .map((product) => {
      const sizePrices = getProductSizePrices(product);
      const sizeKeys = Object.keys(sizePrices);
      const activeSize = sizePrices[selectedSizes[product.id]] !== undefined
        ? selectedSizes[product.id]
        : sizeKeys[0];
      selectedSizes[product.id] = activeSize;

      const currency = product.currency || config.currencySymbol || config.currency;
      const price = getProductPrice(product, activeSize);
      const beadCount = product.beadCount || config.beadCount;
      const safeName = escapeHtml(product.name);
      const safeDesc = escapeHtml(product.description);
      const safeCategory = escapeHtml(product.category);
      const safeMaterial = escapeHtml(product.material);
      const safeSwatch = escapeHtml(product.swatch || '#4A5D4E');
      const imgUrl = resolveImage(product.image);
      const inStock = product.inStock !== false;

      const sizeButtonsHtml = sizeKeys
        .map((size) => {
          const isActive = size === activeSize;
          return `
            <button
              type="button"
              data-product-id="${escapeHtml(product.id)}"
              data-size="${escapeHtml(size)}"
              aria-pressed="${isActive}"
              class="size-toggle-btn tap-press${isActive ? ' is-active' : ''}"
            >
              ${escapeHtml(size)}
            </button>
          `;
        })
        .join('');

      return `
        <article class="product-card" data-card-id="${escapeHtml(product.id)}">
          <div class="img-skeleton product-media">
            <img
              src="${escapeHtml(imgUrl)}"
              alt="${safeName} — ${escapeHtml(beadCount)} beads"
              width="640"
              height="640"
              loading="lazy"
              decoding="async"
              data-product-title="${safeName}"
              data-product-swatch="${safeSwatch}"
              data-product-beads="${escapeHtml(beadCount)}"
              class="product-img"
            />
            <span class="product-badge product-badge-left">
              <span class="swatch-dot" style="background-color: ${safeSwatch};" aria-hidden="true"></span>
              <span>${escapeHtml(beadCount)} Beads</span>
            </span>
            <span class="product-badge product-badge-right">${safeCategory}</span>
            ${inStock ? '' : '<span class="product-badge product-badge-stock">Out of Stock</span>'}
          </div>

          <div class="product-body">
            <div class="product-info">
              <h3 class="product-name">${safeName}</h3>
              ${product.material ? `<p class="product-material">${safeMaterial}</p>` : ''}
              <p class="product-desc">${safeDesc}</p>
            </div>

            <div class="product-controls">
              <div class="size-row">
                <span class="size-row-label">Size</span>
                <div class="size-toggle-group" role="group" aria-label="Select bead size for ${safeName}">
                  ${sizeButtonsHtml}
                </div>
              </div>

              <div class="price-row">
                <span class="price-label">Price (<span class="card-size-label">${escapeHtml(activeSize)}</span>)</span>
                <p class="card-price tabular-nums">${formatCurrency(price, currency)}</p>
              </div>

              <button
                type="button"
                data-order-product="${escapeHtml(product.id)}"
                class="btn btn-primary btn-block order-open-btn tap-press"
                ${inStock ? '' : 'disabled'}
              >
                ${inStock ? `${WHATSAPP_ICON}<span>Order via WhatsApp</span>` : '<span>Currently Out of Stock</span>'}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('img.product-img').forEach((img) => {
    bindImageHandlers(
      img,
      img.dataset.productTitle,
      img.dataset.productSwatch,
      img.dataset.productBeads
    );
  });
}

function initGridEvents() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  grid.addEventListener('click', (event) => {
    const sizeBtn = event.target.closest('.size-toggle-btn');
    if (sizeBtn) {
      updateCardSize(sizeBtn.dataset.productId, sizeBtn.dataset.size);
      return;
    }
    const orderBtn = event.target.closest('.order-open-btn');
    if (orderBtn && !orderBtn.disabled) {
      openOrderModal(orderBtn.dataset.orderProduct, orderBtn);
    }
  });
}

function updateCardSize(productId, newSize) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const sizePrices = getProductSizePrices(product);
  if (sizePrices[newSize] === undefined) return;

  selectedSizes[productId] = newSize;

  const card = document.querySelector(`[data-card-id="${CSS.escape(productId)}"]`);
  if (!card) return;

  card.querySelectorAll('.size-toggle-btn').forEach((btn) => {
    const active = btn.dataset.size === newSize;
    btn.setAttribute('aria-pressed', String(active));
    btn.classList.toggle('is-active', active);
  });

  const currency = product.currency || config.currencySymbol || config.currency;
  const priceEl = card.querySelector('.card-price');
  const sizeLabel = card.querySelector('.card-size-label');
  if (priceEl) priceEl.textContent = formatCurrency(sizePrices[newSize], currency);
  if (sizeLabel) sizeLabel.textContent = newSize;
}

/* -------------------------------------------------------------------------
   Order & Delivery Fee Drawer / Modal
   ------------------------------------------------------------------------- */
function renderDeliveryOptions() {
  const container = document.getElementById('delivery-options');
  if (!container) return;

  container.innerHTML = config.deliveryZones
    .map(
      (zone, idx) => `
      <label class="delivery-option">
        <input
          type="radio"
          name="delivery-zone"
          value="${escapeHtml(zone.id)}"
          class="sr-only"
          ${idx === 0 ? 'checked' : ''}
        />
        <div class="delivery-card">
          <div class="delivery-info">
            <span class="radio-dot" aria-hidden="true"></span>
            <div>
              <span class="delivery-label">${escapeHtml(zone.label)}</span>
              <span class="delivery-eta">${escapeHtml(zone.eta)}</span>
            </div>
          </div>
          <span class="delivery-fee tabular-nums">+ ${formatCurrency(zone.fee)}</span>
        </div>
      </label>
    `
    )
    .join('');

  container.addEventListener('change', (event) => {
    if (event.target && event.target.name === 'delivery-zone') {
      orderState.zoneId = event.target.value;
      updateOrderSummary();
    }
  });
}

function getActiveProduct() {
  return products.find((p) => p.id === orderState.productId);
}

function getActiveZone() {
  return (
    config.deliveryZones.find((z) => z.id === orderState.zoneId) ||
    config.deliveryZones[0]
  );
}

function renderModalSizeButtons(product) {
  const container = document.getElementById('modal-size-options');
  if (!container || !product) return;

  const sizePrices = getProductSizePrices(product);
  const currency = product.currency || config.currencySymbol || config.currency;

  container.innerHTML = Object.entries(sizePrices)
    .map(([size, price]) => {
      const active = size === orderState.size;
      return `
        <button
          type="button"
          data-modal-size="${escapeHtml(size)}"
          aria-pressed="${active}"
          class="modal-size-btn tap-press tabular-nums${active ? ' is-active' : ''}"
        >
          ${escapeHtml(size)} · ${formatCurrency(price, currency)}
        </button>
      `;
    })
    .join('');
}

function updateOrderSummary() {
  const product = getActiveProduct();
  if (!product) return;

  const zone = getActiveZone();
  const currency = product.currency || config.currencySymbol || config.currency;
  const unitPrice = getProductPrice(product, orderState.size);
  const subtotal = unitPrice * orderState.qty;
  const deliveryFee = zone ? zone.fee : 0;
  const grandTotal = subtotal + deliveryFee;

  document.getElementById('modal-bead-size').textContent = orderState.size;
  document.getElementById('modal-bead-count').textContent = String(product.beadCount || config.beadCount);
  document.getElementById('modal-unit-price').textContent = formatCurrency(unitPrice, currency);
  document.getElementById('qty-value').textContent = String(orderState.qty);

  document.getElementById('summary-subtotal-label').textContent =
    `Subtotal (${orderState.qty} × ${orderState.size})`;
  document.getElementById('summary-subtotal').textContent = formatCurrency(subtotal, currency);

  document.getElementById('summary-delivery-label').textContent =
    `Delivery (${zone ? zone.label : 'Standard'})`;
  document.getElementById('summary-delivery').textContent = formatCurrency(deliveryFee, currency);

  document.getElementById('summary-total').textContent = formatCurrency(grandTotal, currency);

  const minusBtn = document.getElementById('qty-minus');
  if (minusBtn) minusBtn.disabled = orderState.qty <= 1;

  renderModalSizeButtons(product);
}

function openOrderModal(productId, triggerEl) {
  const product = products.find((p) => p.id === productId);
  if (!product || product.inStock === false) return;

  const sizePrices = getProductSizePrices(product);
  const sizeKeys = Object.keys(sizePrices);

  orderState.productId = product.id;
  orderState.size = sizePrices[selectedSizes[product.id]] !== undefined
    ? selectedSizes[product.id]
    : sizeKeys[0];
  orderState.qty = 1;
  orderState.lastFocusedEl = triggerEl || document.activeElement;

  document.getElementById('modal-product-name').textContent = product.name;

  const imgWrap = document.getElementById('modal-img-wrap');
  imgWrap.innerHTML = '';
  const thumb = document.createElement('img');
  thumb.id = 'modal-product-img';
  thumb.src = resolveImage(product.image);
  thumb.alt = product.name;
  thumb.onerror = () => {
    imgWrap.innerHTML = `
      <div class="modal-thumb-fallback">
        <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="30" r="18" stroke="${escapeHtml(product.swatch || '#4A5D4E')}" stroke-width="5" stroke-dasharray="1 7" stroke-linecap="round"/>
          <circle cx="32" cy="49" r="3" fill="#C5A059"/>
        </svg>
      </div>
    `;
  };
  imgWrap.appendChild(thumb);

  const activeRadio = document.querySelector(`input[name="delivery-zone"][value="${orderState.zoneId}"]`);
  if (activeRadio) activeRadio.checked = true;

  updateOrderSummary();

  const modal = document.getElementById('order-modal');
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  window.setTimeout(() => {
    const closeBtn = document.getElementById('order-close-btn');
    if (closeBtn) closeBtn.focus();
  }, 60);
}

function closeOrderModal() {
  const modal = document.getElementById('order-modal');
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (orderState.lastFocusedEl && typeof orderState.lastFocusedEl.focus === 'function') {
    orderState.lastFocusedEl.focus();
  }
}

function buildOrderMessage(product, zone, name, address) {
  const currency = product.currency || config.currencySymbol || config.currency;
  const unitPrice = getProductPrice(product, orderState.size);
  const subtotal = unitPrice * orderState.qty;
  const deliveryFee = zone ? zone.fee : 0;
  const grandTotal = subtotal + deliveryFee;

  const extraLines = [];
  if (name) extraLines.push(`Name: ${name}`);
  if (address) extraLines.push(`Address / City: ${address}`);

  return interpolateTemplate(config.defaultMessageTemplate, {
    storeName: config.storeName,
    productName: product.name,
    size: orderState.size,
    beadCount: product.beadCount || config.beadCount,
    unitPrice: formatCurrency(unitPrice, currency),
    qty: orderState.qty,
    subtotal: formatCurrency(subtotal, currency),
    deliveryZone: zone ? zone.label : 'Standard',
    deliveryFee: formatCurrency(deliveryFee, currency),
    grandTotal: formatCurrency(grandTotal, currency),
    customerDetails: extraLines.length > 0 ? `\n${extraLines.join('\n')}` : '',
  });
}

function confirmOrderOnWhatsApp() {
  const product = getActiveProduct();
  if (!product) return;

  const zone = getActiveZone();
  const name = document.getElementById('customer-name').value.trim();
  const address = document.getElementById('customer-address').value.trim();

  const message = buildOrderMessage(product, zone, name, address);
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
}

function initModalControls() {
  document.getElementById('order-close-btn').addEventListener('click', closeOrderModal);
  document.getElementById('order-backdrop').addEventListener('click', closeOrderModal);

  document.getElementById('qty-minus').addEventListener('click', () => {
    if (orderState.qty > 1) {
      orderState.qty -= 1;
      updateOrderSummary();
    }
  });

  document.getElementById('qty-plus').addEventListener('click', () => {
    if (orderState.qty < 99) {
      orderState.qty += 1;
      updateOrderSummary();
    }
  });

  document.getElementById('modal-size-options').addEventListener('click', (event) => {
    const btn = event.target.closest('.modal-size-btn');
    if (!btn) return;
    const size = btn.dataset.modalSize;
    const product = getActiveProduct();
    if (!product || getProductSizePrices(product)[size] === undefined) return;
    orderState.size = size;
    updateCardSize(product.id, size);
    updateOrderSummary();
  });

  document.getElementById('confirm-whatsapp-btn').addEventListener('click', confirmOrderOnWhatsApp);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const modal = document.getElementById('order-modal');
      if (modal && modal.classList.contains('is-open')) {
        closeOrderModal();
      }
    }
  });
}

/* -------------------------------------------------------------------------
   Bootstrap
   ------------------------------------------------------------------------- */
initPreloader();
initMobileMenu();
initStaticBindings();
renderFilters();
initGridEvents();
renderProducts();
renderDeliveryOptions();
initModalControls();
