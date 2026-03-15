/* ===================================
   ATO Brand - Product Detail JavaScript
   =================================== */

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo(0, 0);
  renderProductDetail();
  renderRelatedProducts();
});

// Navigate to new product on hash change (full page reload)
window.addEventListener('hashchange', () => {
  location.reload();
});

/**
 * Render product detail based on URL hash
 */
function renderProductDetail() {
  const productId = window.location.hash.slice(1);
  const product = getProductById(productId);

  if (!product) {
    window.location.href = 'products.html';
    return;
  }

  // Set page title
  document.title = `${product.name} - 아토(ATO)`;

  // Breadcrumb
  const breadcrumb = document.querySelector('.breadcrumb');
  if (breadcrumb) {
    breadcrumb.querySelector('.current').textContent = product.name;
  }

  // Gallery
  renderGallery(product);

  // Product info
  renderProductInfo(product);

  // Detail images
  renderDetailImages(product);
}

/**
 * Render image gallery
 */
function renderGallery(product) {
  const mainImg = document.querySelector('.gallery-main img');
  const thumbContainer = document.querySelector('.gallery-thumbs');

  if (mainImg && product.images.length > 0) {
    mainImg.src = product.images[0];
    mainImg.alt = product.name;
  }

  if (thumbContainer && product.images.length > 1) {
    thumbContainer.innerHTML = product.images.map((src, i) => `
      <div class="gallery-thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
        <img src="${src}" alt="${product.name} ${i + 1}">
      </div>
    `).join('');

    thumbContainer.addEventListener('click', (e) => {
      const thumb = e.target.closest('.gallery-thumb');
      if (!thumb) return;

      const index = parseInt(thumb.dataset.index);
      mainImg.src = product.images[index];

      thumbContainer.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  } else if (thumbContainer) {
    thumbContainer.style.display = 'none';
  }
}

/**
 * Render product info
 */
function renderProductInfo(product) {
  const nameEl = document.querySelector('.product-info h1');
  const categoryEl = document.querySelector('.info-category');
  const priceEl = document.querySelector('.info-price');
  const descEl = document.querySelector('.info-description');
  const featuresList = document.querySelector('.info-features');

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  if (nameEl) nameEl.textContent = product.name;
  if (categoryEl) categoryEl.textContent = product.category;
  if (priceEl) {
    priceEl.innerHTML = `
      <span class="discount-rate">${discount}%</span>
      ${formatPrice(product.price)}
      <span class="original-price">${formatPrice(product.originalPrice)}</span>
    `;
  }
  if (descEl) descEl.textContent = product.description;
  if (featuresList) {
    featuresList.innerHTML = product.features.map(f => `<li>${f}</li>`).join('');
  }
}

/**
 * Render detail images section
 */
function renderDetailImages(product) {
  const section = document.querySelector('.detail-images');
  const list = document.querySelector('.detail-image-list');

  if (!section || !list) return;

  if (product.detailImages.length === 0) {
    section.style.display = 'none';
    return;
  }

  section.style.display = '';
  list.innerHTML = product.detailImages.map(src =>
    `<img src="${src}" alt="${product.name} 상세" loading="lazy">`
  ).join('');
}

/**
 * Render related products
 */
function renderRelatedProducts() {
  const grid = document.querySelector('.related-grid');
  if (!grid) return;

  const currentId = window.location.hash.slice(1);
  const current = getProductById(currentId);
  if (!current) return;

  // Get same category products, excluding current
  let related = PRODUCTS.filter(p => p.id !== currentId && p.category === current.category);

  // If not enough, fill with other products
  if (related.length < 4) {
    const others = PRODUCTS.filter(p => p.id !== currentId && p.category !== current.category);
    related.push(...others);
  }

  grid.innerHTML = related.slice(0, 4).map(createProductCard).join('');
}
