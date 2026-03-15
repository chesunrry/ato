/* ===================================
   ATO Brand - Index Page JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPatternAnimation();
  renderFeaturedProducts();
});

/**
 * Pattern falling animation - shows once per session
 */
function initPatternAnimation() {
  if (sessionStorage.getItem('ato-pattern-shown')) return;

  const overlay = document.createElement('div');
  overlay.className = 'pattern-overlay';
  document.body.appendChild(overlay);

  const count = 25;
  const viewportWidth = window.innerWidth;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'pattern-piece';

    const size = 30 + Math.random() * 50;
    const left = Math.random() * (viewportWidth - size);
    const delay = Math.random() * 2;
    const duration = 2.5 + Math.random() * 2;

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
  }, 4500);

  sessionStorage.setItem('ato-pattern-shown', 'true');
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
