/* ==========================================================================
   BỐ CỤC DÙNG CHUNG CHO GIAO DIỆN KHÁCH HÀNG (HEADER, NAV, FOOTER)
   ========================================================================== */

/**
 * Tạo icon SVG nhỏ gọn dùng cho thanh tìm kiếm, tài khoản và giỏ hàng.
 */
function createUiIcon(name) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    if (name === 'search') {
        const circle = document.createElementNS(svgNS, 'circle');
        circle.setAttribute('cx', '11');
        circle.setAttribute('cy', '11');
        circle.setAttribute('r', '7');
        const line = document.createElementNS(svgNS, 'line');
        line.setAttribute('x1', '21');
        line.setAttribute('y1', '21');
        line.setAttribute('x2', '16.65');
        line.setAttribute('y2', '16.65');
        svg.appendChild(circle);
        svg.appendChild(line);
    } else if (name === 'user') {
        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2');
        const circle = document.createElementNS(svgNS, 'circle');
        circle.setAttribute('cx', '12');
        circle.setAttribute('cy', '7');
        circle.setAttribute('r', '4');
        svg.appendChild(path);
        svg.appendChild(circle);
    } else if (name === 'cart') {
        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', 'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z');
        const line = document.createElementNS(svgNS, 'line');
        line.setAttribute('x1', '3');
        line.setAttribute('y1', '6');
        line.setAttribute('x2', '21');
        line.setAttribute('y2', '6');
        const arc = document.createElementNS(svgNS, 'path');
        arc.setAttribute('d', 'M16 10a4 4 0 0 1-8 0');
        svg.appendChild(path);
        svg.appendChild(line);
        svg.appendChild(arc);
    }

    return svg;
}

/**
 * Render Header + Thanh điều hướng danh mục + Thanh thông báo nguồn dữ liệu.
 */
function renderCustomerHeader(options = {}) {
    const headerContainer = document.getElementById('site-header-mount');
    if (!headerContainer) return;

    clearEl(headerContainer);

    // Thanh thông báo ngắn gọn về trạng thái dữ liệu demo / API
    const noticeBar = createEl('div', { className: 'top-notice-bar' });
    const noticeInner = createEl('div', { className: 'container top-notice-inner' });
    const noticeText = createEl('span', {
        attrs: { id: 'data-source-indicator' },
        text: 'Đang kiểm tra kết nối dữ liệu...'
    });
    const adminShortcut = createEl('a', {
        className: 'top-notice-link',
        text: 'Trang quản trị (Prototype)',
        attrs: { href: '../admin/categories.html' }
    });
    noticeInner.appendChild(noticeText);
    noticeInner.appendChild(adminShortcut);
    noticeBar.appendChild(noticeInner);
    headerContainer.appendChild(noticeBar);

    const header = createEl('header', { className: 'site-header' });
    const mainWrap = createEl('div', { className: 'container header-main' });

    // Logo dạng chữ FASHION STORE
    const logo = createEl('a', {
        className: 'brand-logo',
        text: 'FASHION STORE',
        attrs: { href: 'index.html' }
    });

    // Thanh tìm kiếm sản phẩm
    const searchForm = createEl('form', {
        className: 'header-search',
        attrs: { role: 'search', action: 'products.html', method: 'get' }
    });
    const searchLabel = createEl('label', {
        className: 'sr-only',
        text: 'Tìm kiếm sản phẩm',
        attrs: { for: 'header-search-input' }
    });
    const searchInput = createEl('input', {
        attrs: {
            id: 'header-search-input',
            type: 'search',
            name: 'q',
            placeholder: 'Tìm kiếm sản phẩm...',
            value: options.searchQuery || ''
        }
    });
    const searchBtn = createEl('button', {
        attrs: { type: 'submit', 'aria-label': 'Tìm kiếm' }
    });
    searchBtn.appendChild(createUiIcon('search'));
    searchForm.appendChild(searchLabel);
    searchForm.appendChild(searchInput);
    searchForm.appendChild(searchBtn);

    // Nếu trang hiện tại có callback tìm kiếm cục bộ thì xử lý trực tiếp, ngược lại chuyển sang products.html
    if (typeof options.onSearchSubmit === 'function') {
        searchForm.addEventListener('submit', (event) => {
            event.preventDefault();
            options.onSearchSubmit(searchInput.value.trim());
        });
    }

    // Nhóm icon Tài khoản và Giỏ hàng
    const actions = createEl('div', { className: 'header-actions' });

    const accountLink = createEl('a', {
        className: 'icon-link',
        attrs: { href: 'login.html', 'aria-label': 'Tài khoản' }
    });
    accountLink.appendChild(createUiIcon('user'));
    accountLink.appendChild(createEl('span', { text: 'Tài khoản' }));

    const cartLink = createEl('a', {
        className: 'icon-link',
        attrs: { href: 'cart.html', 'aria-label': 'Giỏ hàng' }
    });
    cartLink.appendChild(createUiIcon('cart'));
    cartLink.appendChild(createEl('span', { text: 'Giỏ hàng' }));
    const cartCount = createEl('span', {
        className: 'cart-badge',
        text: String(getDemoCartCount()),
        attrs: { id: 'header-cart-count' }
    });
    cartLink.appendChild(cartCount);

    actions.appendChild(accountLink);
    actions.appendChild(cartLink);

    mainWrap.appendChild(logo);
    mainWrap.appendChild(searchForm);
    mainWrap.appendChild(actions);
    header.appendChild(mainWrap);

    // Thanh điều hướng danh mục
    const nav = createEl('nav', {
        className: 'site-nav',
        attrs: { 'aria-label': 'Điều hướng danh mục' }
    });
    const navContainer = createEl('div', { className: 'container' });
    const navList = createEl('ul', {
        className: 'nav-list',
        attrs: { id: 'main-nav-list' }
    });

    navContainer.appendChild(navList);
    nav.appendChild(navContainer);
    header.appendChild(nav);
    headerContainer.appendChild(header);
}

/**
 * Cập nhật danh sách liên kết danh mục trên Navigation từ API hoặc Mock.
 */
function populateNavigationCategories(categories, activeCategoryId, activePage) {
    const navList = document.getElementById('main-nav-list');
    if (!navList) return;
    clearEl(navList);

    const makeNavItem = (label, href, isActive, onClick) => {
        const li = createEl('li');
        const link = createEl('a', {
            className: isActive ? 'nav-link nav-link--active' : 'nav-link',
            text: label,
            attrs: { href }
        });
        if (typeof onClick === 'function') {
            link.addEventListener('click', onClick);
        }
        li.appendChild(link);
        return li;
    };

    const isHomeActive = activePage === 'home' && !activeCategoryId;
    navList.appendChild(makeNavItem('Trang chủ', 'index.html', isHomeActive));

    categories.forEach((cat) => {
        const isCurrent = Number(activeCategoryId) === Number(cat.CategoryID);
        navList.appendChild(makeNavItem(
            cat.CategoryName,
            `products.html?category=${encodeURIComponent(cat.CategoryID)}`,
            isCurrent
        ));
    });

    const isAllProducts = activePage === 'products' && !activeCategoryId;
    navList.appendChild(makeNavItem('Tất cả sản phẩm', 'products.html', isAllProducts));
}

/**
 * Cập nhật thông báo trạng thái nguồn dữ liệu ở thanh trên cùng.
 */
function updateDataSourceIndicator(message, isDemo) {
    const indicator = document.getElementById('data-source-indicator');
    if (!indicator) return;
    indicator.textContent = isDemo ? `[Chế độ Demo] ${message}` : message;
}

/**
 * Render Footer dùng chung (không tạo thông tin doanh nghiệp giả).
 */
function renderCustomerFooter() {
    const footerMount = document.getElementById('site-footer-mount');
    if (!footerMount) return;
    clearEl(footerMount);

    const footer = createEl('footer', { className: 'site-footer' });
    const container = createEl('div', { className: 'container' });
    const grid = createEl('div', { className: 'footer-grid' });

    // Cột 1: Tên cửa hàng & giới thiệu ngắn
    const col1 = createEl('div');
    col1.appendChild(createEl('h2', { className: 'footer-heading', text: 'FASHION STORE' }));
    col1.appendChild(createEl('p', {
        className: 'footer-text',
        text: 'Cửa hàng thời trang ứng dụng phong cách tối giản, tập trung vào trang phục cơ bản dễ phối hằng ngày.'
    }));

    // Cột 2: Chính sách đổi trả
    const col2 = createEl('div');
    col2.appendChild(createEl('h2', { className: 'footer-heading', text: 'Chính sách đổi trả' }));
    const ul2 = createEl('ul', { className: 'footer-list' });
    ul2.appendChild(createEl('li', { text: 'Hỗ trợ đổi size trong vòng 7 ngày kể từ khi nhận hàng.' }));
    ul2.appendChild(createEl('li', { text: 'Sản phẩm đổi trả cần giữ nguyên tem nhãn và chưa qua sử dụng.' }));
    col2.appendChild(ul2);

    // Cột 3: Chính sách giao hàng
    const col3 = createEl('div');
    col3.appendChild(createEl('h2', { className: 'footer-heading', text: 'Chính sách giao hàng' }));
    const ul3 = createEl('ul', { className: 'footer-list' });
    ul3.appendChild(createEl('li', { text: 'Giao hàng tiêu chuẩn toàn quốc trong 2 - 5 ngày làm việc.' }));
    ul3.appendChild(createEl('li', { text: 'Cho phép kiểm tra tình trạng ngoại quan gói hàng khi nhận.' }));
    col3.appendChild(ul3);

    // Cột 4: Thông tin liên hệ (không tạo thông tin giả)
    const col4 = createEl('div');
    col4.appendChild(createEl('h2', { className: 'footer-heading', text: 'Thông tin liên hệ' }));
    col4.appendChild(createEl('p', {
        className: 'footer-text',
        text: 'Thông tin địa chỉ cửa hàng và tổng đài hỗ trợ sẽ được cập nhật khi triển khai chính thức.'
    }));

    grid.appendChild(col1);
    grid.appendChild(col2);
    grid.appendChild(col3);
    grid.appendChild(col4);

    const bottom = createEl('div', { className: 'footer-bottom' });
    bottom.appendChild(createEl('span', { text: 'FASHION STORE — Đồ án Phát triển ứng dụng web' }));
    bottom.appendChild(createEl('span', { text: 'Giao diện báo cáo tiến độ giữa kỳ' }));

    container.appendChild(grid);
    container.appendChild(bottom);
    footer.appendChild(container);
    footerMount.appendChild(footer);
}
