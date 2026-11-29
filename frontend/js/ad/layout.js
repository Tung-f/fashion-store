/* ==========================================================================
   BỐ CỤC DÙNG CHUNG CHO GIAO DIỆN QUẢN TRỊ (PROTOTYPE CỤC BỘ)
   ========================================================================== */

const ADMIN_NAV_ITEMS = [
    { key: 'dashboard', label: 'Tổng quan', href: 'dashboard.html' },
    { key: 'products', label: 'Sản phẩm', href: 'products.html' },
    { key: 'categories', label: 'Danh mục', href: 'categories.html' },
    { key: 'orders', label: 'Đơn hàng', href: 'orders.html' },
    { key: 'customers', label: 'Khách hàng', href: 'customers.html' },
    { key: 'staff', label: 'Nhân viên', href: 'staff.html' }
];

/**
 * Render Sidebar và Topbar cho trang quản trị.
 */
function renderAdminLayout(activeKey, pageTitle) {
    const sidebarMount = document.getElementById('admin-sidebar-mount');
    const topbarMount = document.getElementById('admin-topbar-mount');

    if (sidebarMount) {
        clearEl(sidebarMount);
        sidebarMount.className = 'admin-sidebar';

        const brand = createEl('div', { className: 'admin-brand' });
        brand.appendChild(createEl('span', { className: 'admin-brand-title', text: 'FASHION STORE' }));
        brand.appendChild(createEl('span', { className: 'admin-brand-sub', text: 'Quản trị (Prototype)' }));
        sidebarMount.appendChild(brand);

        const nav = createEl('nav', {
            className: 'admin-nav',
            attrs: { 'aria-label': 'Menu quản trị' }
        });

        ADMIN_NAV_ITEMS.forEach((item) => {
            const link = createEl('a', {
                className: item.key === activeKey ? 'admin-nav-link admin-nav-link--active' : 'admin-nav-link',
                text: item.label,
                attrs: { href: item.href }
            });
            nav.appendChild(link);
        });

        const footerGroup = createEl('div', { className: 'admin-nav-footer' });
        footerGroup.appendChild(createEl('a', {
            className: 'admin-nav-link',
            text: 'Xem cửa hàng',
            attrs: { href: '../customer/index.html' }
        }));
        const logoutLink = createEl('a', {
            className: 'admin-nav-link',
            text: 'Đăng xuất',
            attrs: { href: '../customer/login.html' }
        });
        footerGroup.appendChild(logoutLink);

        nav.appendChild(footerGroup);
        sidebarMount.appendChild(nav);
    }

    if (topbarMount) {
        clearEl(topbarMount);
        topbarMount.className = 'admin-topbar';

        const left = createEl('div', { className: 'catalog-controls' });
        const menuBtn = createEl('button', {
            className: 'btn btn-outline btn-sm admin-menu-btn',
            text: 'Menu',
            attrs: { type: 'button', 'aria-expanded': 'false' }
        });
        menuBtn.addEventListener('click', () => {
            if (sidebarMount) {
                const isOpen = sidebarMount.classList.toggle('admin-sidebar--open');
                menuBtn.setAttribute('aria-expanded', String(isOpen));
            }
        });
        left.appendChild(menuBtn);
        left.appendChild(createEl('h1', { className: 'admin-topbar-title', text: pageTitle }));

        const right = createEl('span', {
            className: 'status-label status-label--inactive',
            text: 'Prototype chưa bật xác thực RBAC'
        });

        topbarMount.appendChild(left);
        topbarMount.appendChild(right);
    }
}

/**
 * Hiển thị thông báo kết quả thao tác trong khu vực quản trị.
 */
function showAdminMessage(containerId, message, type) {
    const box = document.getElementById(containerId);
    if (!box) return;
    box.hidden = false;
    box.textContent = message;
    if (type === 'success') {
        box.className = 'status-bar status-bar--success';
    } else if (type === 'error') {
        box.className = 'status-bar status-bar--error';
    } else {
        box.className = 'status-bar status-bar--demo';
    }
}
