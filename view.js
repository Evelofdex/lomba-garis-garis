// C'Sweet Frontend Script

let products = [];

let cart = [];
let variantModalOpen = false;
let selectedTopping = null;
let pendingBrothProduct = null;
let selectedBroth = null;
let cartOpen = false;
let checkoutStep = "cart"; // cart, checkout, pay, done
let currentOrder = null;
let paymentPollTimer = null;
let qrisCountdownTimer = null;
let mobileMenuOpen = false;
let isScrolled = false;
let normalHeaderHeight = 0;
let productObserver = null;
const visibleProductIds = new Set();

const formatPrice = (price) =>
  new Intl.NumberFormat("ID-id", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

function showToast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>✓</span> ${message}`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    const mobileBar = document.getElementById("mobile-cart-bar");
    if (mobileBar) {
      toast.style.bottom = `${24 + mobileBar.offsetHeight + 14}px`;
    }
  });

  setTimeout(() => toast.remove(), 2400);
}

function renderApp() {
  const appRoot = document.getElementById("app-root");
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const cartCount = cart.length;

  appRoot.innerHTML = `
    <div class="app-shell" id="top">
      <header class="site-header ${isScrolled ? 'site-header--floating' : ''}">
        <a href="#top" class="brand-mark"><span>C'</span>Sweet<i></i></a>
        <nav aria-label="Navigasi utama" class="${mobileMenuOpen ? 'nav-open' : ''}">
          <button type="button" data-scroll-target="menu">Menu</button>
          <button type="button" data-scroll-target="story">Cerita Kami</button>
        </nav>
        <button class="pill-button bag-button" id="open-cart-btn">
          <svg fill="none" height="20" viewBox="0 0 24 24" width="20"><g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></g></svg>
          <span>Keranjang</span>
          <b>${cartCount}</b>
        </button>
        <button type="button" class="hamburger-btn" id="hamburger-btn" aria-label="Buka menu" aria-expanded="${mobileMenuOpen}">
          <svg fill="none" height="24" viewBox="0 0 24 24" width="24">
            <path d="${mobileMenuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'}" stroke="currentColor" stroke-linecap="round" stroke-width="2.2"/>
          </svg>
        </button>
      </header>
      <div class="header-spacer" id="header-spacer" style="height: ${isScrolled ? normalHeaderHeight : 0}px;"></div>

      <main>
        <section class="hero">
          <div class="hero-copy">
            <h1>
              <span class="headline-row">
                <span class="headline-word headline-word--soft">Lembut,</span>
                <span class="headline-word headline-word--chewy">kenyal,</span>
              </span>
              <span class="headline-row">
                <em class="headline-word headline-word--sweetly">manisnya</em>
                <span class="headline-word headline-word--yours">untukmu.</span>
              </span>
            </h1>
            <p class="hero-description">
              Kenyalnya C'Sweet, jelly yang segar, dan kuah susu lembut dalam satu mangkuk bahagia.
            </p>
            <div class="hero-actions">
              <button type="button" class="pill-button primary-button" data-scroll-target="menu">
                Pesan sekarang 
                <svg fill="none" height="20" viewBox="0 0 24 24" width="20"><g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></g></svg>
              </button>
              <span>Mulai dari Rp12.000</span>
            </div>
          </div>
        </section>

        <section class="menu-section" id="menu">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Pilih favoritmu</p>
              <h2>Kenali menu kami.</h2>
            </div>
            <p>Dibuat segar setiap hari dengan bahan pilihan dan kuah susu yang ringan.</p>
          </div>
          <div class="product-grid" id="product-grid"></div>
        </section>

        <section class="story-band" id="story">
          <div class="story-copy">
            <p class="eyebrow">Kenapa kamu bakal suka</p>
            <h2>Serius soal kekenyalan.</h2>
            <p>
              QQ berarti kenyal sempurna. Bola ubi dan taro kami dibuat dalam porsi kecil, lalu
              dipadukan dengan topping yang punya tekstur dan rasa berbeda. Nggak pernah membosankan.
            </p>
          </div>
        </section>
      </main>

      <footer>
        <div class="footer-inner">
          <div class="footer-brand">
            <a href="#top" class="brand-mark"><span>C'</span>Sweet<i></i></a>
            <p>Dibuat manis di Indonesia. Dessert Taiwan dengan C'Sweet kenyal dan kuah susu lembut.</p>
          </div>

          <div class="footer-grid">
            <div class="footer-col">
              <h4>Hubungi Kami</h4>
              <ul>
                <li><a href="mailto:someone@example.com">someone@example.com</a></li>
                <li><a href="tel:+6281234567890">+62 812-3456-7890</a></li>
                <li>Jl. Contoh Manis No. 12, Jakarta</li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Jelajahi</h4>
              <ul>
                <li><button type="button" data-scroll-target="menu">Menu</button></li>
                <li><button type="button" data-scroll-target="story">Cerita Kami</button></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Jam Buka</h4>
              <ul>
                <li>Senin - Jumat: 10.00 - 21.00</li>
                <li>Sabtu - Minggu: 10.00 - 22.00</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© 2025 C'Sweet. Hak cipta dilindungi.</span>
          </div>
        </div>
      </footer>

      ${cartCount > 0 && !cartOpen ? `
        <button class="pill-button primary-button mobile-cart-bar" id="mobile-cart-bar" style="position:fixed; bottom:24px; left:50%; transform:translateX(-50%); z-index:900; box-shadow:0 12px 32px rgba(0,0,0,0.2);">
          <span>Keranjang (${cartCount} item)</span>
          <strong>${formatPrice(total)}</strong>
        </button>
      ` : ''}

      ${variantModalOpen ? renderVariantModal() : ''}
      ${pendingBrothProduct ? renderBrothModal() : ''}
      ${cartOpen ? renderCartDrawer(total) : ''}
    </div>
  `;

  attachEventHandlers();
}

function renderProductCards() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const primaryProduct = products.find((p) => p.id === 'signature') || products[0];
  const heroImage = primaryProduct ? primaryProduct.image : 'images/signature.jpeg';
  const heroTone = primaryProduct ? primaryProduct.tone : 'apricot';

  grid.innerHTML = `
    <article class="product-card product-card--single ${visibleProductIds.has('csweet-main') ? 'is-visible' : ''}" data-id="csweet-main">
      <div class="product-visual product-visual--${heroTone}" data-action="open-variants">
        <div class="product-photo-frame">
          <img alt="C'Sweet Dessert" class="product-photo" src="${heroImage}" />
        </div>
      </div>
      <div class="product-copy">
        <div>
          <h3>C'Sweet Dessert</h3>
        </div>
        <div class="product-footer">
          <button class="pill-button primary-button" data-action="open-variants">
            <p>Tambah ke keranjang</p>
          </button>
        </div>
      </div>
    </article>
  `;

  observeProductCards();
}

function observeProductCards() {
  if (productObserver) {
    productObserver.disconnect();
  }

  const cards = document.querySelectorAll('.product-card');
  if (!cards.length) return;

  productObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute('data-id');
        if (entry.intersectionRatio >= 0.4) {
          entry.target.classList.add('is-visible');
          if (id) visibleProductIds.add(id);
        } else if (entry.intersectionRatio <= 0.1) {
          entry.target.classList.remove('is-visible');
          if (id) visibleProductIds.delete(id);
        }
      });
    },
    { threshold: [0, 0.1, 1] }
  );

  cards.forEach((card) => productObserver.observe(card));
}

function renderVariantModal() {
  const product = products.find((p) => p.id === 'signature') || products[0];
  if (!product) return '';

  const toppingChoices = ['Nata De coco', 'Tanpa Topping'];

  return `
    <div class="modal-backdrop" id="variant-backdrop">
      <section class="variant-modal" role="dialog" aria-modal="true" aria-label="Pilih topping C'Sweet">
        <div class="modal-top">
          <div>
            <h2>${product.name}</h2>
          </div>
          <button class="ghost-icon" id="close-variant-btn" aria-label="Tutup">✕</button>
        </div>

        <div class="variant-layout">
          <div class="variant-photo variant-visual--${product.tone}">
            <img src="${product.image}" alt="${product.name}" />
          </div>

          <div class="variant-details">
            <p class="variant-desc">${product.description}</p>
            <strong class="variant-price">${formatPrice(product.price)}</strong>

            <div class="variant-topping-section">
              <h3>Pilih topping</h3>
              <div class="variant-topping-list">
                ${toppingChoices.map((topping) => `
                  <button type="button" class="pill-button topping-pill ${selectedTopping === topping ? 'is-selected' : ''}" data-topping-choice="${topping}">
                    ${topping}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="variant-confirm-wrap ${selectedTopping ? 'is-visible' : ''}">
          <button type="button" class="pill-button primary-button modal-cta" id="confirm-variant-btn">
            <span>Konfirmasi · ${selectedTopping || ''}</span>
            <span>${formatPrice(product.price)}</span>
          </button>
        </div>
      </section>
    </div>
  `;
}

function renderBrothModal() {
  if (!pendingBrothProduct) return '';
  const isCold = selectedBroth === 'Kuah susu dingin';
  const isWarm = selectedBroth === 'Kuah susu hangat';

  return `
    <div class="modal-backdrop" id="broth-backdrop">
      <section class="broth-modal" role="dialog" aria-modal="true" aria-label="Pilih kuah susu">
        <div class="modal-top">
          <div>
            <h2>Pilih sisi kuahmu.</h2>
          </div>
          <button class="ghost-icon" id="close-broth-btn" aria-label="Tutup">✕</button>
        </div>

        <div class="broth-split-card ${selectedBroth ? 'has-selection' : ''}">
          <button type="button" class="broth-side broth-side--cold ${isCold ? 'is-selected' : ''}" data-broth="Kuah susu dingin">
            <span class="broth-icon" aria-hidden="true">
              <img src="/icons/product_choice_card/frozen-light-blue.svg" alt="" />
            </span>
            <strong>Kuah susu dingin</strong>
            <span class="broth-tag">Segar · Dingin</span>
          </button>

          <button type="button" class="broth-side broth-side--warm ${isWarm ? 'is-selected' : ''}" data-broth="Kuah susu hangat">
            <span class="broth-icon" aria-hidden="true">
              <img src="/icons/product_choice_card/hot-light-red.svg" alt="" />
            </span>
            <strong>Kuah susu hangat</strong>
            <span class="broth-tag">Lembut · Hangat</span>
          </button>
        </div>

        <div class="broth-confirm-wrap ${selectedBroth ? 'is-visible' : ''}">
          <button type="button" class="pill-button primary-button modal-cta" id="confirm-broth-btn">
            <span>Konfirmasi · ${selectedBroth || ''}</span>
            <span>${formatPrice(pendingBrothProduct.price)}</span>
          </button>
        </div>
      </section>
    </div>
  `;
}

function renderCartItemsMarkup() {
  if (cart.length === 0) {
    return `
      <div style="text-align:center; padding:40px 0; color:var(--text-muted);">
        <p>Keranjang kamu masih kosong. Yuk, pilih yang kenyal-kenyal.</p>
      </div>
    `;
  }

  return cart.map((item, idx) => {
    const details = [item.topping, item.broth].filter(Boolean).join(' · ');
    return `
      <article class="cart-item">
        <div style="flex:1;">
          <h3>${item.name}</h3>
          ${details ? `<p>${details}</p>` : ''}
          <strong>${formatPrice(item.price)}</strong>
        </div>
        <button class="remove-button" data-index="${idx}">X</button>
      </article>
    `;
  }).join('');
}

function formatCountdownText() {
  if (!currentOrder || !currentOrder.expiresAt) return '15:00';
  const remainingMs = Math.max(0, new Date(currentOrder.expiresAt).getTime() - Date.now());
  if (remainingMs === 0) return 'Kedaluwarsa';
  const totalSec = Math.ceil(remainingMs / 1000);
  const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const secs = String(totalSec % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

function stopQrisCountdown() {
  if (qrisCountdownTimer) {
    clearInterval(qrisCountdownTimer);
    qrisCountdownTimer = null;
  }
}

function startQrisCountdown() {
  stopQrisCountdown();
  const update = () => {
    const el = document.getElementById('qris-countdown-text');
    const wrap = document.getElementById('qris-countdown');
    if (!el || checkoutStep !== 'pay') {
      stopQrisCountdown();
      return;
    }
    const text = formatCountdownText();
    el.textContent = text;
    if (text === 'Kedaluwarsa') {
      if (wrap) wrap.classList.add('is-expired');
      stopQrisCountdown();
      stopPaymentPolling();
    }
  };
  update();
  qrisCountdownTimer = setInterval(update, 1000);
}

function stopPaymentPolling() {
  stopQrisCountdown();
  if (paymentPollTimer) {
    clearInterval(paymentPollTimer);
    paymentPollTimer = null;
  }
}

async function checkOrderPaymentStatus(manual = false) {
  if (!currentOrder || checkoutStep !== 'pay') {
    stopPaymentPolling();
    return;
  }

  try {
    const res = await fetch(`/api/orders/${encodeURIComponent(currentOrder.orderCode)}/status`);
    const data = await res.json();
    if (data.status === 'paid') {
      stopPaymentPolling();
      checkoutStep = 'done';
      cart = [];
      renderApp();
      return;
    }
    if (data.status === 'failed') {
      stopPaymentPolling();
      showToast('Pembayaran dibatalkan atau kedaluwarsa');
    } else if (manual) {
      showToast('Menunggu pembayaran...');
    }
  } catch (err) {
    if (manual) {
      showToast('Gagal mengecek status pembayaran');
    }
  }
}

function startPaymentPolling() {
  stopPaymentPolling();
  paymentPollTimer = setInterval(() => checkOrderPaymentStatus(false), 3000);
}

function renderCartDrawer(total) {
  return `
    <div class="drawer-backdrop" id="drawer-backdrop">
      <aside class="cart-drawer">
        <div class="drawer-header">
          <div>
            <p class="eyebrow">${checkoutStep === 'cart' ? 'Keranjangmu' : 'Pemesanan cepat'}</p>
            <h2>
              ${checkoutStep === 'cart' ? 'Sebentar lagi jadi milikmu.' : ''}
              ${checkoutStep === 'checkout' ? 'Kirim ke mana?' : ''}
              ${checkoutStep === 'pay' ? 'Scan & nikmati.' : ''}
              ${checkoutStep === 'done' ? 'Asyik, sudah dibayar!' : ''}
            </h2>
          </div>
          <button class="ghost-icon" id="close-drawer-btn">✕</button>
        </div>

        ${checkoutStep === 'cart' ? `
          <div class="cart-items">
            ${renderCartItemsMarkup()}
          </div>
          ${cart.length > 0 ? `
            <div class="drawer-footer">
              <div class="total-row">
                <span>Total</span>
                <strong>${formatPrice(total)}</strong>
              </div>
              <button class="pill-button primary-button modal-cta" id="proceed-checkout-btn">
                Lanjut ke pemesanan →
              </button>
            </div>
          ` : ''}
        ` : ''}

        ${checkoutStep === 'checkout' ? `
          <form class="checkout-form" id="checkout-form-elem">
            <label>Nama penerima <input name="name" placeholder="Nama kamu" required /></label>
            <label>Nomor WhatsApp <input name="whatsapp" inputmode="tel" placeholder="08xx xxxx xxxx" required /></label>
            <label>Alamat pengantaran <textarea name="address" placeholder="Nama jalan, nomor, dan patokan" required rows="3"></textarea></label>
            <div class="delivery-note">
              <img src="icons/delivery-clock.svg" alt="" width="24" height="24" style="flex-shrink:0;" />
              <span><strong>Estimasi 25-35 menit</strong>Dikirim dari outlet terdekat</span>
            </div>
            <button class="pill-button primary-button modal-cta" type="submit">
              Lanjut bayar <span>${formatPrice(total)}</span>
            </button>
          </form>
        ` : ''}

        ${checkoutStep === 'pay' ? `
          <div class="payment-step">
            <div class="qris-countdown" id="qris-countdown">
              <span>Berlaku</span>
              <strong id="qris-countdown-text">${formatCountdownText()}</strong>
            </div>
            <div class="qris-card">
              <div class="qris-label">
                <strong>QRIS</strong>
                <span>MIDTRANS SANDBOX</span>
              </div>
              ${currentOrder && currentOrder.qrCodeUrl ? `
                <div style="background:#fdfbf7; padding:12px; border-radius:var(--radius-sm); margin-bottom:16px;">
                  <img src="${currentOrder.qrCodeUrl}" alt="QRIS Pembayaran" style="width:100%; height:auto; display:block; border-radius:8px;" />
                </div>
              ` : `
                <div class="qr-code">
                  ${Array.from({length: 81}, (_, i) => `<i class="${i % 3 === 0 || i % 7 === 0 ? 'filled' : ''}"></i>`).join('')}
                </div>
              `}
              <p style="font-size:0.8rem; font-weight:700;">C'SWEET INDONESIA</p>
              <strong>${formatPrice(currentOrder ? currentOrder.total : total)}</strong>
            </div>
            <p style="font-size:0.9rem; color:var(--text-muted);">Scan dengan Midtrans QRIS Simulator, GoPay, OVO, DANA, atau mobile banking. Status dicek otomatis setiap beberapa detik.</p>
            <button class="pill-button primary-button modal-cta" id="check-payment-btn">
              Cek status pembayaran
            </button>
          </div>
        ` : ''}

        ${checkoutStep === 'done' ? `
          <div class="success-step">
            <div class="success-icon">✓</div>
            <h3>Pesanan ${currentOrder ? `#${currentOrder.orderCode}` : '#CS2841'} dikonfirmasi</h3>
            <p>Pesanan kamu sedang kami siapkan. Update pesanan akan dikirim ke WhatsApp.</p>
            <div style="background:var(--apricot-bg); padding:16px; border-radius:14px; width:100%;">
              <span>Estimasi tiba</span><br>
              <strong>25–35 menit</strong>
            </div>
            <button class="pill-button primary-button modal-cta" id="back-to-menu-btn" style="background:var(--text-main);">
              Kembali ke menu
            </button>
          </div>
        ` : ''}
      </aside>
    </div>
  `;
}

function closeCartDrawer(resetStep = false) {
  stopPaymentPolling();
  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = backdrop ? backdrop.querySelector('.cart-drawer') : null;
  if (!backdrop || !drawer) {
    cartOpen = false;
    if (resetStep) checkoutStep = 'cart';
    renderApp();
    return;
  }
  if (backdrop.classList.contains('closing')) return;

  let finished = false;
  const finishClose = () => {
    if (finished) return;
    finished = true;
    cartOpen = false;
    if (resetStep) checkoutStep = 'cart';
    renderApp();
  };

  backdrop.classList.add('closing');
  drawer.addEventListener('animationend', finishClose, { once: true });
  setTimeout(finishClose, 320);
}

function updateCartDrawerUI() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const bagCount = document.querySelector('#open-cart-btn b');
  if (bagCount) {
    bagCount.textContent = cart.length;
  }

  const cartItemsElem = document.querySelector('.cart-items');
  if (cartItemsElem) {
    cartItemsElem.innerHTML = renderCartItemsMarkup();
  }

  const drawerFooter = document.querySelector('.drawer-footer');
  if (cart.length === 0) {
    if (drawerFooter) drawerFooter.remove();
  } else if (drawerFooter) {
    const totalStrong = drawerFooter.querySelector('.total-row strong');
    if (totalStrong) totalStrong.textContent = formatPrice(total);
  }

  attachRemoveHandlers();
}

function attachRemoveHandlers() {
  document.querySelectorAll('.remove-button').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'));
      cart.splice(idx, 1);
      updateCartDrawerUI();
    });
  });
}

function attachEventHandlers() {
  renderProductCards();

  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navElem = document.querySelector('.site-header nav');
  if (hamburgerBtn && navElem) {
    hamburgerBtn.addEventListener('click', () => {
      mobileMenuOpen = !mobileMenuOpen;
      navElem.classList.toggle('nav-open', mobileMenuOpen);
      hamburgerBtn.setAttribute('aria-expanded', String(mobileMenuOpen));
      const path = hamburgerBtn.querySelector('path');
      if (path) {
        path.setAttribute('d', mobileMenuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16');
      }
    });
  }

  document.querySelectorAll('.brand-mark[href="#top"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (mobileMenuOpen && navElem && hamburgerBtn) {
        mobileMenuOpen = false;
        navElem.classList.remove('nav-open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        const path = hamburgerBtn.querySelector('path');
        if (path) path.setAttribute('d', 'M4 7h16M4 12h16M4 17h16');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-scroll-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (mobileMenuOpen && navElem && hamburgerBtn) {
        mobileMenuOpen = false;
        navElem.classList.remove('nav-open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        const path = hamburgerBtn.querySelector('path');
        if (path) path.setAttribute('d', 'M4 7h16M4 12h16M4 17h16');
      }
      const targetId = btn.getAttribute('data-scroll-target');
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  document.querySelectorAll('[data-action="open-variants"]').forEach(el => {
    el.addEventListener('click', () => {
      selectedTopping = null;
      variantModalOpen = true;
      renderApp();
    });
  });

  const closeVariantBtn = document.getElementById('close-variant-btn');
  if (closeVariantBtn) {
    closeVariantBtn.addEventListener('click', () => {
      variantModalOpen = false;
      selectedTopping = null;
      renderApp();
    });
  }

  const variantBackdrop = document.getElementById('variant-backdrop');
  if (variantBackdrop) {
    variantBackdrop.addEventListener('click', (e) => {
      if (e.target === variantBackdrop) {
        variantModalOpen = false;
        selectedTopping = null;
        renderApp();
      }
    });
  }

  document.querySelectorAll('[data-topping-choice]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedTopping = btn.getAttribute('data-topping-choice');
      document.querySelectorAll('[data-topping-choice]').forEach(el => {
        el.classList.toggle('is-selected', el.getAttribute('data-topping-choice') === selectedTopping);
      });
      const confirmWrap = document.querySelector('.variant-confirm-wrap');
      const confirmBtn = document.getElementById('confirm-variant-btn');
      if (confirmWrap && confirmBtn) {
        confirmWrap.classList.add('is-visible');
        const labelSpan = confirmBtn.querySelector('span');
        if (labelSpan) labelSpan.textContent = `Konfirmasi · ${selectedTopping}`;
      }
    });
  });

  const confirmVariantBtn = document.getElementById('confirm-variant-btn');
  if (confirmVariantBtn) {
    confirmVariantBtn.addEventListener('click', () => {
      const prod = products.find((p) => p.id === 'signature') || products[0];
      if (!prod || !selectedTopping) return;
      variantModalOpen = false;
      pendingBrothProduct = { ...prod, topping: selectedTopping };
      selectedTopping = null;
      selectedBroth = null;
      renderApp();
    });
  }

  function addPendingProductWithBroth(broth) {
    if (!pendingBrothProduct || !broth) return;
    const prod = pendingBrothProduct;
    cart.push({ ...prod, broth, cartId: Date.now() });
    pendingBrothProduct = null;
    selectedBroth = null;
    const label = [prod.topping, broth].filter(Boolean).join(' · ');
    showToast(`${prod.name} (${label}) masuk ke keranjang`);
    renderApp();
  }

  const closeBrothBtn = document.getElementById('close-broth-btn');
  if (closeBrothBtn) {
    closeBrothBtn.addEventListener('click', () => {
      pendingBrothProduct = null;
      selectedBroth = null;
      renderApp();
    });
  }

  const brothBackdrop = document.getElementById('broth-backdrop');
  if (brothBackdrop) {
    brothBackdrop.addEventListener('click', (e) => {
      if (e.target === brothBackdrop) {
        pendingBrothProduct = null;
        selectedBroth = null;
        renderApp();
      }
    });
  }

  document.querySelectorAll('.broth-side').forEach(side => {
    side.addEventListener('click', () => {
      const broth = side.getAttribute('data-broth');
      selectedBroth = broth;
      const splitCard = document.querySelector('.broth-split-card');
      if (splitCard) splitCard.classList.add('has-selection');

      document.querySelectorAll('.broth-side').forEach(el => {
        el.classList.toggle('is-selected', el.getAttribute('data-broth') === broth);
      });

      const confirmWrap = document.querySelector('.broth-confirm-wrap');
      const confirmBtn = document.getElementById('confirm-broth-btn');
      if (confirmWrap && confirmBtn) {
        confirmWrap.classList.add('is-visible');
        const labelSpan = confirmBtn.querySelector('span');
        if (labelSpan) labelSpan.textContent = `Konfirmasi · ${broth}`;
      }
    });
  });

  const confirmBrothBtn = document.getElementById('confirm-broth-btn');
  if (confirmBrothBtn) {
    confirmBrothBtn.addEventListener('click', () => {
      addPendingProductWithBroth(selectedBroth);
    });
  }

  const openCartBtn = document.getElementById('open-cart-btn');
  if (openCartBtn) {
    openCartBtn.addEventListener('click', () => {
      checkoutStep = 'cart';
      cartOpen = true;
      renderApp();
    });
  }

  const mobileCartBar = document.getElementById('mobile-cart-bar');
  if (mobileCartBar) {
    mobileCartBar.addEventListener('click', () => {
      checkoutStep = 'cart';
      cartOpen = true;
      renderApp();
    });
  }

  const closeDrawerBtn = document.getElementById('close-drawer-btn');
  if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener('click', () => closeCartDrawer(false));
  }

  attachRemoveHandlers();

  const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');
  if (proceedCheckoutBtn) {
    proceedCheckoutBtn.addEventListener('click', () => {
      checkoutStep = 'checkout';
      renderApp();
    });
  }

  const checkoutFormElem = document.getElementById('checkout-form-elem');
  if (checkoutFormElem) {
    checkoutFormElem.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = checkoutFormElem.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      const formData = new FormData(checkoutFormElem);
      const orderData = {
        customer_name: formData.get('name'),
        whatsapp: formData.get('whatsapp'),
        address: formData.get('address'),
        items: cart.map((item) => ({ id: item.id, topping: item.topping, broth: item.broth })),
      };

      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderData),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          showToast(data.error || 'Gagal membuat QRIS pembayaran');
          if (submitBtn) submitBtn.disabled = false;
          return;
        }
        currentOrder = {
          orderCode: data.orderCode,
          total: data.total,
          qrCodeUrl: data.qrCodeUrl,
          qrString: data.qrString,
          expiresAt: data.expiresAt || new Date(Date.now() + 15 * 60 * 1000).toISOString(),
        };
        checkoutStep = 'pay';
        renderApp();
        startPaymentPolling();
        startQrisCountdown();
      } catch (err) {
        showToast('Server tidak terhubung');
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  const checkPaymentBtn = document.getElementById('check-payment-btn');
  if (checkPaymentBtn) {
    checkPaymentBtn.addEventListener('click', async () => {
      if (!currentOrder) return;
      checkPaymentBtn.disabled = true;
      await checkOrderPaymentStatus(true);
      checkPaymentBtn.disabled = false;
    });
  }

  const backToMenuBtn = document.getElementById('back-to-menu-btn');
  if (backToMenuBtn) {
    backToMenuBtn.addEventListener('click', () => closeCartDrawer(true));
  }
}

async function loadCatalog() {
  try {
    const prodRes = await fetch('/api/products');
    if (prodRes.ok) products = await prodRes.json();
  } catch (err) {
    console.log('Backend offline, using fallback catalog:', err);
  }
  renderApp();
}

function updateFloatingHeader() {
  const header = document.querySelector('.site-header');
  const spacer = document.getElementById('header-spacer');
  if (!header || !spacer) return;

  const y = window.scrollY;
  if (!isScrolled && y > 40) {
    normalHeaderHeight = header.offsetHeight;
    isScrolled = true;
    spacer.style.height = `${normalHeaderHeight}px`;
    header.classList.add('site-header--floating');
  } else if (isScrolled && y <= 8) {
    isScrolled = false;
    header.classList.remove('site-header--floating');
    spacer.style.height = '0px';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderApp();
  loadCatalog();
  window.addEventListener('scroll', updateFloatingHeader, { passive: true });
});
