/* ===================================
   ATO Brand - Products Page JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
  initCategoryFilter();
  renderAllProducts();
});

let currentCategory = '전체';

/**
 * Initialize category filter buttons
 */
function initCategoryFilter() {
  const filterContainer = document.querySelector('.filter-inner');
  if (!filterContainer) return;

  const categories = getCategories();

  filterContainer.innerHTML = categories.map(cat => `
    <button class="filter-btn ${cat === '전체' ? 'active' : ''}" data-category="${cat}">
      ${cat}
    </button>
  `).join('');

  filterContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    currentCategory = btn.dataset.category;

    // Update active state
    filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    renderAllProducts();
  });
}

/**
 * Render products based on current filter
 */
function renderAllProducts() {
  const grid = document.querySelector('.products-grid');
  const countEl = document.querySelector('.products-count');
  if (!grid) return;

  const products = getProductsByCategory(currentCategory);

  if (countEl) {
    countEl.innerHTML = `총 <strong>${products.length}</strong>개의 상품`;
  }

  if (products.length === 0) {
    grid.innerHTML = '<div class="no-results"><p>해당 카테고리에 상품이 없습니다.</p></div>';
    return;
  }

  grid.innerHTML = products.map(createProductCard).join('');
}
