/* ===================================
   ATO Brand - Product Data
   =================================== */

const PRODUCTS = [
  {
    id: 'hat',
    name: '아토 아기 모자',
    price: 25000,
    originalPrice: 32000,
    category: '의류',
    badge: 'BEST',
    description: '부드러운 오가닉 코튼 소재로 제작된 아토 캐릭터 아기 모자입니다. 아이의 민감한 피부에도 안심하고 사용할 수 있습니다.',
    features: ['오가닉 코튼 100%', '자외선 차단 기능', '조절 가능한 사이즈', '사계절 착용 가능'],
    thumbnail: 'assets/판매 물품/아토 모자 (1).png',
    images: [
      'assets/판매 물품/아토 모자 (1).png',
      'assets/판매 물품/아토 모자 (2).png'
    ],
    detailImages: []
  },
  {
    id: 'baby-clothes',
    name: '아토 아기옷 세트',
    price: 39000,
    originalPrice: 48000,
    category: '의류',
    badge: 'NEW',
    description: '아토 캐릭터가 포인트된 순면 아기옷 세트입니다. 편안한 착용감과 귀여운 디자인으로 우리 아이의 첫 옷으로 안성맞춤입니다.',
    features: ['순면 100%', '스냅 버튼 디자인', '세탁기 사용 가능', '신생아~12개월'],
    thumbnail: 'assets/판매 물품/아토 아기옷 (1).png',
    images: [
      'assets/판매 물품/아토 아기옷 (1).png',
      'assets/판매 물품/아토 아기옷 (2).png'
    ],
    detailImages: []
  },
  {
    id: 'cookie',
    name: '아토 곡물 쿠키',
    price: 2500,
    originalPrice: 15000,
    category: '식품',
    badge: 'BEST',
    description: '국내산 유기농 곡물로 만든 건강한 아기 쿠키입니다. 인공 첨가물 없이 자연 그대로의 맛을 담았습니다.',
    features: ['유기농 곡물 100%', '무첨가 · 무색소', '6개월 이상', 'HACCP 인증'],
    thumbnail: 'assets/판매 물품/아토 쿠키 (1).png',
    images: [
      'assets/판매 물품/아토 쿠키 (1).png',
      'assets/판매 물품/아토 쿠키 (2).png',
      'assets/판매 물품/아토 쿠키 (3).png'
    ],
    detailImages: [
      'assets/상세페이지/캐릭터포스터-아토의곡물쿠키-202457019-이선아.jpg'
    ]
  },
  {
    id: 'rattle',
    name: '아토 딸랑이',
    price: 18000,
    originalPrice: 22000,
    category: '완구',
    badge: '',
    description: '아기의 감각 발달을 돕는 아토 캐릭터 딸랑이입니다. 안전한 소재와 부드러운 촉감으로 아이가 마음껏 놀 수 있습니다.',
    features: ['KC 안전인증', '무독성 소재', '감각 발달 도움', '0세부터 사용가능'],
    thumbnail: 'assets/판매 물품/아토 딸랑이.png',
    images: [
      'assets/판매 물품/아토 딸랑이.png'
    ],
    detailImages: [
      'assets/상세페이지/아토딸랑이광고.jpg',
      'assets/상세페이지/아토-포스터(놀잇감).jpg'
    ]
  },
  {
    id: 'bottle',
    name: '아토 젖병',
    price: 22000,
    originalPrice: 28000,
    category: '케어',
    badge: 'BEST',
    description: '아기의 수유를 편안하게 도와주는 아토 캐릭터 젖병입니다. 배앓이 방지 기능과 안티콜릭 시스템이 적용되었습니다.',
    features: ['PPSU 소재', '안티콜릭 시스템', 'BPA FREE', '160ml / 260ml'],
    thumbnail: 'assets/판매 물품/아토 젖병 (1).png',
    images: [
      'assets/판매 물품/아토 젖병 (1).png',
      'assets/판매 물품/아토 젖병 (2).png',
      'assets/판매 물품/아토 젖병 (3).png',
      'assets/판매 물품/아토 젖병 (4).png',
      'assets/판매 물품/아토 젖병 (5).png'
    ],
    detailImages: []
  },
  {
    id: 'backpack',
    name: '아토 유아 백팩',
    price: 45000,
    originalPrice: 55000,
    category: '의류',
    badge: 'NEW',
    description: '가볍고 실용적인 아토 캐릭터 유아 백팩입니다. 인체공학적 설계로 아이의 척추 건강을 생각했습니다.',
    features: ['초경량 설계', '방수 원단', '인체공학 어깨끈', '미아방지 스트랩 포함'],
    thumbnail: 'assets/판매 물품/아토 백팩1.png',
    images: [
      'assets/판매 물품/아토 백팩1.png',
      'assets/판매 물품/아토 백팩2.png',
      'assets/판매 물품/아토 백팩3.png',
      'assets/판매 물품/아토 백팩4.png',
      'assets/판매 물품/아토 백팩5.png'
    ],
    detailImages: []
  },
  {
    id: 'dog-book',
    name: '아토와 강아지 사전',
    price: 15000,
    originalPrice: 18000,
    category: '완구',
    badge: '',
    description: '아토와 함께하는 강아지 사전! 귀여운 일러스트와 함께 다양한 강아지 친구들을 만나보세요.',
    features: ['보드북 타입', '안전 잉크 사용', '16페이지', '12개월 이상'],
    thumbnail: 'assets/판매 물품/아토 강아지사전.png',
    images: [
      'assets/판매 물품/아토 강아지사전.png'
    ],
    detailImages: []
  },
  {
    id: 'lotion',
    name: '아토 순한 로션',
    price: 28000,
    originalPrice: 35000,
    category: '케어',
    badge: 'BEST',
    description: '아이의 민감한 피부를 위한 순한 보습 로션입니다. 네잎클로버 추출물과 천연 보습 성분이 피부를 촉촉하게 지켜줍니다.',
    features: ['피부과 테스트 완료', '무향 · 무색소', '네잎클로버 추출물', 'EWG 그린 등급'],
    thumbnail: 'assets/판매 물품/아토 로션.png',
    images: [
      'assets/판매 물품/아토 로션.png'
    ],
    detailImages: []
  },
  {
    id: 'clover-juice',
    name: '아토 네잎클로버 주스',
    price: 2000,
    originalPrice: 3000,
    category: '식품',
    badge: 'NEW',
    description: '네잎클로버 추출물이 들어간 아이를 위한 건강 주스입니다. 자연 그대로의 맛과 영양을 담았습니다.',
    features: ['무첨가 · 무색소', '네잎클로버 추출물', '6개월 이상', 'HACCP 인증'],
    thumbnail: 'assets/판매 물품/아토 음료 (1).png',
    images: [
      'assets/판매 물품/아토 음료 (1).png',
      'assets/판매 물품/아토 음료 (2).png'
    ],
    detailImages: [
      'assets/상세페이지/캐릭터포스터-아토의네잎클로버주스-202457019 이선아.jpg'
    ]
  },
  {
    id: 'picture-book',
    name: '아토와 친구들 그림책',
    price: 16000,
    originalPrice: 20000,
    category: '완구',
    badge: 'NEW',
    description: '아토와 친구들의 따뜻한 이야기가 담긴 그림책입니다. 아름다운 일러스트와 함께 아이의 상상력을 키워주세요.',
    features: ['하드커버 그림책', '안전 잉크 사용', '32페이지', '24개월 이상'],
    thumbnail: 'assets/판매 물품/아토 그림책.png',
    images: [
      'assets/판매 물품/아토 그림책.png'
    ],
    detailImages: [
      'assets/상세페이지/캐릭터포스터-아토와친구들그림책-202457019 이선아.jpg'
    ]
  }
];

/**
 * Format price with Korean won
 */
function formatPrice(price) {
  return price.toLocaleString('ko-KR') + '원';
}

/**
 * Get product by ID
 */
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

/**
 * Get products by category
 */
function getProductsByCategory(category) {
  if (!category || category === '전체') return PRODUCTS;
  return PRODUCTS.filter(p => p.category === category);
}

/**
 * Get unique categories
 */
function getCategories() {
  return ['전체', ...new Set(PRODUCTS.map(p => p.category))];
}

/**
 * Create product card HTML
 */
function createProductCard(product) {
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  return `
    <a href="product-detail.html#${product.id}" class="product-card">
      <div class="card-image">
        <img src="${product.thumbnail}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="card-badge">${product.badge}</span>` : ''}
      </div>
      <div class="card-info">
        <p class="card-category">${product.category}</p>
        <h3 class="card-name">${product.name}</h3>
        <p class="card-price">
          <span class="discount-rate">${discount}%</span>
          ${formatPrice(product.price)}
          <span class="original">${formatPrice(product.originalPrice)}</span>
        </p>
      </div>
    </a>
  `;
}
