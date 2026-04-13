/* ===========================
   Alpha Bank - Main JavaScript
   =========================== */

// ---- Page Loader ----
window.addEventListener('load', () => {
  const loader = document.getElementById('pageLoader');
  const bar = document.getElementById('loaderBar');
  if (!loader) return;

  let width = 0;
  const interval = setInterval(() => {
    width += Math.random() * 15;
    if (width >= 100) { width = 100; clearInterval(interval); }
    if (bar) bar.style.width = width + '%';
  }, 80);

  setTimeout(() => {
    if (loader) {
      loader.style.opacity = '0';
      setTimeout(() => { loader.style.display = 'none'; }, 500);
    }
  }, 900);
});

// ---- Theme Toggle ----
const themeToggle = document.getElementById('themeToggle');
const themeThumb = document.getElementById('themeThumb');
const html = document.documentElement;

function setTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('alphabank-theme', theme);
  if (themeToggle) {
    if (theme === 'dark') {
      themeToggle.classList.add('dark');
      if (themeThumb) themeThumb.textContent = '🌙';
    } else {
      themeToggle.classList.remove('dark');
      if (themeThumb) themeThumb.textContent = '☀️';
    }
  }
}

// Load saved theme
const savedTheme = localStorage.getItem('alphabank-theme') || 'light';
setTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
}

// ---- Navbar Scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
}, { passive: true });

// ---- Mobile Nav ----
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileNavClose = document.getElementById('mobileNavClose');

function syncMobileNavState(isOpen) {
  if (!mobileNav) return;
  mobileNav.classList.toggle('open', isOpen);
  mobileNav.classList.toggle('active', isOpen);
  if (hamburger) hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

function toggleMobileNav(forceState) {
  if (!mobileNav) return;
  const shouldOpen = typeof forceState === 'boolean' ? forceState : !mobileNav.classList.contains('open');
  syncMobileNavState(shouldOpen);
}

function closeMobileNav() {
  syncMobileNavState(false);
}
window.closeMobileNav = closeMobileNav;

if (hamburger && mobileNav && !hamburger.dataset.navBound) {
  hamburger.dataset.navBound = 'true';
  hamburger.setAttribute('aria-controls', 'mobileNav');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.addEventListener('click', () => toggleMobileNav());
}
if (mobileNavClose && !mobileNavClose.dataset.navBound) {
  mobileNavClose.dataset.navBound = 'true';
  mobileNavClose.addEventListener('click', closeMobileNav);
}
if (mobileNav && !mobileNav.dataset.linksBound) {
  mobileNav.dataset.linksBound = 'true';
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => closeMobileNav());
  });
}
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) closeMobileNav();
});

// ---- Scroll Reveal ----
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ---- Animated Counters ----
const counters = document.querySelectorAll('[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const duration = 2000;
  const startTime = performance.now();

  function formatNumber(num, original) {
    if (original >= 1e12) return (num / 1e12).toFixed(1);
    if (original >= 1e6) return (num / 1e6).toFixed(1);
    if (num >= 1000) return Math.floor(num).toLocaleString();
    return Math.floor(num);
  }

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutQuart(progress);
    const current = eased * target;
    el.textContent = prefix + formatNumber(current, target) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

// ---- Testimonials Carousel ----
const track = document.getElementById('testimonialTrack');
const dotsContainer = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (track) {
  const cards = track.querySelectorAll('.testimonial-card');
  let current = 0;
  let autoSlideInterval;
  let cardsPerView = getCardsPerView();

  function getCardsPerView() {
    if (window.innerWidth < 600) return 1;
    if (window.innerWidth < 900) return 2;
    return 3;
  }

  function getTotalSlides() {
    return Math.max(1, cards.length - cardsPerView + 1);
  }

  // Create dots
  function createDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const total = getTotalSlides();
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('div');
      dot.className = 'carousel-dot' + (i === current ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsContainer) return;
    dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  function goTo(index) {
    const total = getTotalSlides();
    current = Math.max(0, Math.min(index, total - 1));
    const cardWidth = cards[0].offsetWidth + 24; // gap
    track.style.transform = `translateX(-${current * cardWidth}px)`;
    updateDots();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetAutoSlide(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetAutoSlide(); });

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(() => {
      const total = getTotalSlides();
      goTo(current + 1 < total ? current + 1 : 0);
    }, 5000);
  }

  // Touch support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goTo(current + 1);
      else goTo(current - 1);
    }
    resetAutoSlide();
  }, { passive: true });

  window.addEventListener('resize', () => {
    cardsPerView = getCardsPerView();
    createDots();
    goTo(Math.min(current, getTotalSlides() - 1));
  });

  createDots();
  resetAutoSlide();
}

// ---- Toast Notifications ----
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ️'}</span><span class="toast-msg">${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
window.showToast = showToast;

// ---- Currency Converter ----
const rates = {
  USD: 1, EUR: 0.9284, GBP: 0.7865, NGN: 1512.5, JPY: 149.82
};

function convertCurrency() {
  const amount = parseFloat(document.getElementById('currencyInput')?.value) || 0;
  const from = document.getElementById('fromCurrency')?.value || 'USD';
  const to = document.getElementById('toCurrency')?.value || 'EUR';
  const result = (amount / rates[from]) * rates[to];
  const el = document.getElementById('convertedAmount');
  if (el) el.textContent = result.toFixed(2) + ' ' + to;
}
window.convertCurrency = convertCurrency;

function swapCurrencies() {
  const from = document.getElementById('fromCurrency');
  const to = document.getElementById('toCurrency');
  if (from && to) {
    const tmp = from.value;
    from.value = to.value;
    to.value = tmp;
    convertCurrency();
  }
}
window.swapCurrencies = swapCurrencies;

// Auto convert on input change
['currencyInput', 'fromCurrency', 'toCurrency'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('change', convertCurrency);
});
convertCurrency();

// ---- Card 3D Tilt Effect ----
const cardScene = document.querySelector('.card-3d-scene');
if (cardScene) {
  cardScene.addEventListener('mousemove', (e) => {
    const rect = cardScene.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const mainCard = cardScene.querySelector('.card-main');
    if (mainCard) {
      mainCard.style.transform = `translateY(${y * -20}px) rotate(${x * 8 - 3}deg)`;
    }
  });
  cardScene.addEventListener('mouseleave', () => {
    const mainCard = cardScene.querySelector('.card-main');
    if (mainCard) mainCard.style.transform = '';
  });
}

// ---- Smooth page transitions for internal links ----
document.querySelectorAll('a[href$=".html"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && !href.startsWith('http') && !href.startsWith('#')) {
      e.preventDefault();
      document.body.style.opacity = '0';
      document.body.style.transition = 'opacity 0.3s ease';
      setTimeout(() => { window.location.href = href; }, 300);
    }
  });
});
document.body.style.opacity = '1';
document.body.style.transition = 'opacity 0.3s ease';

// Show welcome toast on first visit
if (!sessionStorage.getItem('alpha-welcomed')) {
  setTimeout(() => {
    showToast('Welcome to Alpha Bank! 🚀', 'success');
    sessionStorage.setItem('alpha-welcomed', '1');
  }, 1500);
}
