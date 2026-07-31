// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function() {
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
      if (nav.style.display === 'flex') {
        nav.style.position = 'absolute';
        nav.style.top = '72px';
        nav.style.left = '0';
        nav.style.right = '0';
        nav.style.background = 'white';
        nav.style.flexDirection = 'column';
        nav.style.padding = '20px';
        nav.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        nav.style.borderBottom = '1px solid #e2e8f0';
      }
    });
  }

  // Product pagination & filtering
  initProducts();
});

function initProducts() {
  const grid = document.getElementById('productsGrid');
  const pagination = document.getElementById('pagination');
  const categoryList = document.getElementById('categoryList');
  if (!grid || !pagination) return;

  const PER_PAGE = 8;
  let currentPage = 1;
  let currentCategory = 'all';

  const cards = Array.from(grid.querySelectorAll('.product-card'));
  const total = cards.length;

  function getFiltered() {
    if (currentCategory === 'all') return cards;
    return cards.filter(c => c.dataset.category === currentCategory);
  }

  function render() {
    const filtered = getFiltered();
    const totalPages = Math.ceil(filtered.length / PER_PAGE) || 1;

    if (currentPage > totalPages) currentPage = totalPages;

    // Hide all, show current page
    cards.forEach(c => c.classList.remove('visible'));
    const start = (currentPage - 1) * PER_PAGE;
    const end = Math.min(start + PER_PAGE, filtered.length);
    for (let i = start; i < end; i++) {
      if (filtered[i]) filtered[i].classList.add('visible');
    }

    // Render pagination
    renderPagination(totalPages);

    // Scroll to top of grid
    grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderPagination(totalPages) {
    if (totalPages <= 1) {
      pagination.innerHTML = '';
      return;
    }
    let html = '';
    // Prev
    html += `<button class="page-btn ${currentPage <= 1 ? 'disabled' : ''}" data-page="${currentPage - 1}" ${currentPage <= 1 ? 'disabled' : ''}>‹</button>`;
    // Pages
    for (let i = 1; i <= totalPages; i++) {
      html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    // Next
    html += `<button class="page-btn ${currentPage >= totalPages ? 'disabled' : ''}" data-page="${currentPage + 1}" ${currentPage >= totalPages ? 'disabled' : ''}>›</button>`;
    pagination.innerHTML = html;

    // Bind pagination clicks
    pagination.querySelectorAll('.page-btn:not(.disabled)').forEach(btn => {
      btn.addEventListener('click', function() {
        const page = parseInt(this.dataset.page);
        if (!isNaN(page) && page !== currentPage) {
          currentPage = page;
          render();
        }
      });
    });
  }

  // Category filtering
  if (categoryList) {
    categoryList.querySelectorAll('.category-link').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        categoryList.querySelectorAll('.category-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        currentCategory = this.dataset.category;
        currentPage = 1;
        render();
      });
    });
  }

  // Initial render
  currentPage = 1;
  render();
}