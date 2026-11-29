/* ==========================================================================
   TRANG THÔNG BÁO CHỨC NĂNG ĐANG PHÁT TRIỂN (KHU VỰC QUẢN TRỊ)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const key = document.body.dataset.adminPage || 'dashboard';
    const title = document.body.dataset.adminTitle || 'Quản trị hệ thống';
    renderAdminLayout(key, title);
});
