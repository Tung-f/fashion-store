/* ==========================================================================
   TRẠNG THÁI XÁC THỰC & GIỎ HÀNG DEMO PHÍA CLIENT
   Lưu ý bảo mật: Authentication và RBAC Backend chưa hoàn thành.
   Không lưu mật khẩu, không gán quyền ADMIN giả lập trong LocalStorage.
   ========================================================================== */

const DEMO_CART_STORAGE_KEY = 'fashion_store_demo_cart';

/**
 * Đọc danh sách sản phẩm trong giỏ hàng demo cục bộ.
 */
function getDemoCartItems() {
    try {
        const raw = localStorage.getItem(DEMO_CART_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

/**
 * Lưu giỏ hàng demo vào localStorage (chỉ phục vụ xem trước giao diện khi API giỏ hàng chưa có).
 */
function saveDemoCartItems(items) {
    try {
        localStorage.setItem(DEMO_CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
        // Bỏ qua nếu trình duyệt chặn storage
    }
}

/**
 * Tính tổng số lượng sản phẩm hiện có trong giỏ hàng demo.
 */
function getDemoCartCount() {
    return getDemoCartItems().reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
}

/**
 * Cập nhật số lượng hiển thị trên biểu tượng giỏ hàng ở Header.
 */
function updateHeaderCartBadge() {
    const badge = document.getElementById('header-cart-count');
    if (badge) {
        badge.textContent = String(getDemoCartCount());
    }
}

/**
 * Thêm sản phẩm vào giỏ hàng demo phía trình duyệt.
 */
function addItemToDemoCart(item) {
    const cart = getDemoCartItems();
    const existing = cart.find(
        (entry) => entry.productId === item.productId && entry.variantId === item.variantId
    );

    if (existing) {
        existing.quantity += item.quantity;
    } else {
        cart.push(item);
    }

    saveDemoCartItems(cart);
    updateHeaderCartBadge();
}
