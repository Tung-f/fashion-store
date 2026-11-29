/* ==========================================================================
   LOGIC HIỂN THỊ, TÌM KIẾM, LỌC, SẮP XẾP VÀ PHÂN TRANG DANH SÁCH SẢN PHẨM
   Dùng chung cho Trang chủ (index.html) và Trang danh sách (products.html)
   ========================================================================== */

const PRICE_RANGES = [
    { id: 'all', label: 'Tất cả mức giá', min: 0, max: Infinity },
    { id: 'under-300', label: 'Dưới 300.000 ₫', min: 0, max: 299999 },
    { id: '300-500', label: '300.000 ₫ - 500.000 ₫', min: 300000, max: 500000 },
    { id: 'over-500', label: 'Trên 500.000 ₫', min: 500001, max: Infinity }
];

/**
 * Tạo thẻ Product Card tối giản: Ảnh 3:4, Tên sản phẩm, Giá bán, Liên kết xem chi tiết.
 */
function createProductCard(product) {
    const detailUrl = `product-detail.html?id=${encodeURIComponent(product.ProductID)}`;
    const article = createEl('article', { className: 'product-card' });

    const imageLink = createEl('a', {
        className: 'product-card-image-link',
        attrs: { href: detailUrl, 'aria-label': product.ProductName }
    });
    imageLink.appendChild(createProductImageFrame(product.ImageURL, product.ProductName));

    const body = createEl('div', { className: 'product-card-body' });

    const titleLink = createEl('a', {
        className: 'product-card-title',
        text: product.ProductName,
        attrs: { href: detailUrl }
    });

    const price = createEl('p', {
        className: 'product-card-price',
        text: formatCurrency(product.Price)
    });

    const detailLink = createEl('a', {
        className: 'product-card-detail-link',
        text: 'Xem chi tiết',
        attrs: { href: detailUrl }
    });

    body.appendChild(titleLink);
    body.appendChild(price);
    body.appendChild(detailLink);

    article.appendChild(imageLink);
    article.appendChild(body);
    return article;
}

/**
 * Khởi tạo trang danh mục sản phẩm (dùng chung cho index.html và products.html).
 */
async function initCatalogPage(pageConfig) {
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get('category') || '';
    const initialQuery = params.get('q') || '';

    const state = {
        categories: [],
        products: [],
        variants: typeof MOCK_VARIANTS !== 'undefined' ? MOCK_VARIANTS : [],
        categoryId: initialCategory,
        searchQuery: initialQuery,
        priceRangeId: 'all',
        size: '',
        sortBy: 'default',
        currentPage: 1,
        pageSize: pageConfig.enablePagination ? 8 : 50
    };

    renderCustomerHeader({
        searchQuery: state.searchQuery,
        onSearchSubmit: (keyword) => {
            state.searchQuery = keyword;
            state.currentPage = 1;
            applyFiltersAndRender();
        }
    });
    renderCustomerFooter();

    const gridEl = document.getElementById('product-grid');
    const countEl = document.getElementById('catalog-count');
    const titleEl = document.getElementById('catalog-title');
    const sortEl = document.getElementById('sort-select');
    const clearBtn = document.getElementById('clear-filters-btn');
    const statusBox = document.getElementById('catalog-status-bar');
    const paginationEl = document.getElementById('catalog-pagination');
    const filterToggleBtn = document.getElementById('filter-toggle-btn');
    const filterSidebar = document.getElementById('filter-sidebar');

    // Bật/tắt bộ lọc trên màn hình nhỏ
    if (filterToggleBtn && filterSidebar) {
        filterToggleBtn.addEventListener('click', () => {
            const isOpen = filterSidebar.classList.toggle('filter-sidebar--open');
            filterToggleBtn.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // Hiển thị trạng thái đang tải
    if (gridEl) {
        clearEl(gridEl);
        const loading = createEl('div', { className: 'state-box', text: 'Đang tải danh sách sản phẩm...' });
        loading.style.gridColumn = '1 / -1';
        gridEl.appendChild(loading);
    }

    // Tải danh mục (ưu tiên API thực tế GET /api/categories)
    try {
        const catResult = await loadCategoriesWithSource();
        state.categories = catResult.categories;
        populateNavigationCategories(state.categories, state.categoryId, pageConfig.pageName);

        const sourceMessage = catResult.isDemo
            ? `${catResult.notice} Sản phẩm đang dùng dữ liệu mẫu.`
            : 'Danh mục đang lấy từ API Backend (/api/categories). Sản phẩm đang dùng dữ liệu mẫu (API /api/products chưa triển khai).';

        updateDataSourceIndicator(sourceMessage, catResult.isDemo);
        if (statusBox) {
            statusBox.className = catResult.isDemo ? 'status-bar status-bar--error' : 'status-bar status-bar--demo';
            statusBox.textContent = sourceMessage;
        }
    } catch (error) {
        updateDataSourceIndicator(`Lỗi tải danh mục: ${error.message}`, true);
        if (statusBox) {
            statusBox.className = 'status-bar status-bar--error';
            statusBox.textContent = `Không thể tải danh mục từ Backend (${error.message}).`;
        }
    }

    // Lấy danh sách sản phẩm đang kinh doanh (IsActive === true) từ dữ liệu mẫu
    if (APP_CONFIG.USE_MOCK_DATA && typeof MOCK_PRODUCTS !== 'undefined') {
        state.products = MOCK_PRODUCTS.filter((item) => item.IsActive === true);
    }

    // Vẽ các tùy chọn bộ lọc
    renderCategoryFilterOptions();
    renderPriceFilterOptions();
    renderSizeFilterOptions();

    if (sortEl) {
        sortEl.addEventListener('change', () => {
            state.sortBy = sortEl.value;
            state.currentPage = 1;
            applyFiltersAndRender();
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            state.categoryId = '';
            state.searchQuery = '';
            state.priceRangeId = 'all';
            state.size = '';
            state.sortBy = 'default';
            state.currentPage = 1;

            const searchInput = document.getElementById('header-search-input');
            if (searchInput) searchInput.value = '';
            if (sortEl) sortEl.value = 'default';

            renderCategoryFilterOptions();
            renderPriceFilterOptions();
            renderSizeFilterOptions();
            populateNavigationCategories(state.categories, '', pageConfig.pageName);
            if (window.location.protocol !== 'file:' && window.history && window.history.replaceState) {
                window.history.replaceState(null, '', window.location.pathname);
            }
            applyFiltersAndRender();
        });
    }

    function renderCategoryFilterOptions() {
        const container = document.getElementById('filter-category-list');
        if (!container) return;
        clearEl(container);

        const makeRadio = (idValue, labelText) => {
            const label = createEl('label', { className: 'filter-option' });
            const radio = createEl('input', {
                attrs: {
                    type: 'radio',
                    name: 'filter-category',
                    value: idValue
                }
            });
            radio.checked = String(state.categoryId) === String(idValue);
            radio.addEventListener('change', () => {
                state.categoryId = idValue;
                state.currentPage = 1;
                populateNavigationCategories(state.categories, state.categoryId, pageConfig.pageName);
                applyFiltersAndRender();
            });
            label.appendChild(radio);
            label.appendChild(createEl('span', { text: labelText }));
            return label;
        };

        container.appendChild(makeRadio('', 'Tất cả danh mục'));
        state.categories.forEach((cat) => {
            container.appendChild(makeRadio(String(cat.CategoryID), cat.CategoryName));
        });
    }

    function renderPriceFilterOptions() {
        const container = document.getElementById('filter-price-list');
        if (!container) return;
        clearEl(container);

        PRICE_RANGES.forEach((range) => {
            const label = createEl('label', { className: 'filter-option' });
            const radio = createEl('input', {
                attrs: {
                    type: 'radio',
                    name: 'filter-price',
                    value: range.id
                }
            });
            radio.checked = state.priceRangeId === range.id;
            radio.addEventListener('change', () => {
                state.priceRangeId = range.id;
                state.currentPage = 1;
                applyFiltersAndRender();
            });
            label.appendChild(radio);
            label.appendChild(createEl('span', { text: range.label }));
            container.appendChild(label);
        });
    }

    function renderSizeFilterOptions() {
        const container = document.getElementById('filter-size-list');
        const group = document.getElementById('filter-size-group');
        if (!container || !group) return;

        // Lấy danh sách kích thước duy nhất từ dữ liệu biến thể có sẵn
        const availableSizes = Array.from(new Set(
            state.variants
                .filter((v) => v.StockQuantity > 0 && v.Size)
                .map((v) => v.Size)
        ));

        if (availableSizes.length === 0) {
            group.hidden = true;
            return;
        }

        group.hidden = false;
        clearEl(container);

        availableSizes.forEach((sizeLabel) => {
            const btn = createEl('button', {
                className: state.size === sizeLabel ? 'size-chip size-chip--active' : 'size-chip',
                text: sizeLabel,
                attrs: {
                    type: 'button',
                    'aria-pressed': String(state.size === sizeLabel)
                }
            });
            btn.addEventListener('click', () => {
                state.size = state.size === sizeLabel ? '' : sizeLabel;
                state.currentPage = 1;
                renderSizeFilterOptions();
                applyFiltersAndRender();
            });
            container.appendChild(btn);
        });
    }

    function applyFiltersAndRender() {
        const priceRange = PRICE_RANGES.find((r) => r.id === state.priceRangeId) || PRICE_RANGES[0];
        const keyword = state.searchQuery.toLowerCase();

        // Lọc theo danh mục, từ khóa, khoảng giá và kích thước
        let filtered = state.products.filter((product) => {
            if (state.categoryId && Number(product.CategoryID) !== Number(state.categoryId)) {
                return false;
            }
            if (keyword && !product.ProductName.toLowerCase().includes(keyword)) {
                return false;
            }
            if (product.Price < priceRange.min || product.Price > priceRange.max) {
                return false;
            }
            if (state.size) {
                const hasSize = state.variants.some(
                    (v) => v.ProductID === product.ProductID && v.Size === state.size && v.StockQuantity > 0
                );
                if (!hasSize) return false;
            }
            return true;
        });

        // Sắp xếp kết quả
        if (state.sortBy === 'price-asc') {
            filtered = filtered.slice().sort((a, b) => a.Price - b.Price);
        } else if (state.sortBy === 'price-desc') {
            filtered = filtered.slice().sort((a, b) => b.Price - a.Price);
        } else if (state.sortBy === 'name-asc') {
            filtered = filtered.slice().sort((a, b) => a.ProductName.localeCompare(b.ProductName, 'vi'));
        }

        // Cập nhật tiêu đề và số lượng sản phẩm tìm thấy
        if (titleEl) {
            if (state.categoryId) {
                const activeCat = state.categories.find((c) => Number(c.CategoryID) === Number(state.categoryId));
                titleEl.textContent = activeCat ? activeCat.CategoryName : 'Tất cả sản phẩm';
            } else if (state.searchQuery) {
                titleEl.textContent = `Kết quả tìm kiếm: "${state.searchQuery}"`;
            } else {
                titleEl.textContent = 'Tất cả sản phẩm';
            }
        }

        if (countEl) {
            countEl.textContent = `(${filtered.length} sản phẩm)`;
        }

        if (!gridEl) return;
        clearEl(gridEl);

        if (filtered.length === 0) {
            const empty = createEl('div', { className: 'state-box' });
            empty.style.gridColumn = '1 / -1';
            empty.appendChild(createEl('p', {
                text: 'Không tìm thấy sản phẩm phù hợp với tiêu chí đã chọn.'
            }));
            const resetBtn = createEl('button', {
                className: 'btn btn-outline btn-sm',
                text: 'Xóa bộ lọc',
                attrs: { type: 'button' }
            });
            resetBtn.addEventListener('click', () => {
                if (clearBtn) clearBtn.click();
            });
            empty.appendChild(resetBtn);
            gridEl.appendChild(empty);

            if (paginationEl) clearEl(paginationEl);
            return;
        }

        // Phân trang phía client nếu được bật (trên products.html)
        const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
        if (state.currentPage > totalPages) state.currentPage = totalPages;

        const startIndex = (state.currentPage - 1) * state.pageSize;
        const pageItems = filtered.slice(startIndex, startIndex + state.pageSize);

        pageItems.forEach((product) => {
            gridEl.appendChild(createProductCard(product));
        });

        renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
        if (!paginationEl) return;
        clearEl(paginationEl);

        if (!pageConfig.enablePagination || totalPages <= 1) {
            return;
        }

        const makePageBtn = (label, pageNum, disabled, isActive) => {
            const btn = createEl('button', {
                className: isActive ? 'page-btn page-btn--active' : 'page-btn',
                text: label,
                attrs: { type: 'button' }
            });
            btn.disabled = disabled;
            if (!disabled) {
                btn.addEventListener('click', () => {
                    state.currentPage = pageNum;
                    applyFiltersAndRender();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            }
            return btn;
        };

        paginationEl.appendChild(makePageBtn('Trước', state.currentPage - 1, state.currentPage === 1, false));
        for (let i = 1; i <= totalPages; i += 1) {
            paginationEl.appendChild(makePageBtn(String(i), i, false, i === state.currentPage));
        }
        paginationEl.appendChild(makePageBtn('Sau', state.currentPage + 1, state.currentPage === totalPages, false));
    }

    applyFiltersAndRender();
}

document.addEventListener('DOMContentLoaded', () => {
    const pageName = document.body.dataset.page || 'home';
    initCatalogPage({
        pageName,
        enablePagination: pageName === 'products'
    });
});
