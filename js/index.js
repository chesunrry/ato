/* ===================================
   ATO Brand - Index Page JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPatternAnimation();
  initHeroSlider();
  renderFeaturedProducts();
});

/**
 * Pattern falling animation - shows on every page load
 */
function initPatternAnimation() {
  const overlay = document.createElement('div');
  overlay.className = 'pattern-overlay';
  document.body.appendChild(overlay);

  const count = 25;
  const viewportWidth = window.innerWidth;
  const patternImages = [
    'assets/interaction/ato_pattern_1.png',
    'assets/interaction/ato_pattern_2.png',
    'assets/interaction/ato_pattern_3.png'
  ];

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'pattern-piece';

    const randomImg = patternImages[Math.floor(Math.random() * patternImages.length)];
    piece.style.backgroundImage = `url('${randomImg}')`;

    const size = 30 + Math.random() * 50;
    const left = Math.random() * (viewportWidth - size);
    const duration = 7 + Math.random() * 4;
    const delay = Math.random() * 3;

    piece.style.width = size + 'px';
    piece.style.height = size + 'px';
    piece.style.left = left + 'px';
    piece.style.animationDuration = duration + 's';
    piece.style.animationDelay = delay + 's';

    overlay.appendChild(piece);
  }

  // Fade out and remove overlay
  setTimeout(() => {
    overlay.classList.add('fade-out');
    setTimeout(() => {
      overlay.remove();
    }, 1000);
  }, 12000);
}

/**
 * Hero banner slider
 */
function initHeroSlider() {
  const track = document.querySelector('.slider-track');
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.slider-dots .dot');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');

  if (!track || slides.length === 0) return;

  let current = 0;
  const total = slides.length;
  let autoTimer;

  function goTo(index) {
    if (index >= total) index = 0;
    if (index < 0) index = total - 1;
    current = index;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => goTo(current + 1), 6000);
  }

  function stopAuto() {
    clearInterval(autoTimer);
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });
  dots.forEach(dot => {
    dot.addEventListener('click', () => { goTo(parseInt(dot.dataset.index)); startAuto(); });
  });

  startAuto();
}

/**
 * Render featured products on index page
 */
function renderFeaturedProducts() {
  const grid = document.querySelector('.featured-grid');
  if (!grid) return;

  // Show best/new items as featured (up to 8)
  const featured = PRODUCTS.filter(p => p.badge).slice(0, 8);
  
  // If not enough badge products, fill with others
  if (featured.length < 8) {
    const remaining = PRODUCTS.filter(p => !featured.includes(p));
    featured.push(...remaining.slice(0, 8 - featured.length));
  }

  grid.innerHTML = featured.map(createProductCard).join('');
}
