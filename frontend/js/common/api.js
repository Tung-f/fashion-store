/* ==========================================================================
   CẤU HÌNH API & HÀM GỌI BACKEND TẬP TRUNG
   ========================================================================== */

const APP_CONFIG = {
    /*
     * Ưu tiên dùng đường dẫn tương đối "" khi Frontend và Backend chạy cùng origin.
     * Nếu mở Frontend qua port khác (ví dụ Live Server 5500) và Backend đã bật CORS,
     * có thể cấu hình tại đây (ví dụ: "http://localhost:3000").
     */
    API_BASE_URL: '',
    USE_MOCK_DATA: false
};

/**
 * Định dạng tiền tệ VND theo chuẩn vi-VN.
 */
function formatCurrency(price) {
    const numericPrice = Number(price) || 0;
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(numericPrice);
}

/**
 * Tạo đường dẫn API đầy đủ từ đường dẫn tương đối.
 */
function buildApiUrl(path) {
    const base = APP_CONFIG.API_BASE_URL ? APP_CONFIG.API_BASE_URL.replace(/\/$/, '') : '';
    return base + path;
}

/**
 * Gửi HTTP request và xử lý chuẩn response.ok / lỗi mạng / lỗi JSON.
 */
async function fetchJson(path, options = {}) {
    if (window.location.protocol === 'file:' && !APP_CONFIG.API_BASE_URL) {
        throw new Error('Trang đang mở trực tiếp từ file:// nên không thể gọi đường dẫn API tương đối.');
    }

    const url = buildApiUrl(path);
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        },
        ...options
    };

    const response = await fetch(url, config);
    let payload = null;

    try {
        payload = await response.json();
    } catch (parseError) {
        payload = null;
    }

    if (!response.ok) {
        const message = (payload && payload.message)
            ? payload.message
            : `Lỗi HTTP ${response.status} khi gọi ${path}`;
        throw new Error(message);
    }

    return payload;
}

/**
 * Kiểm tra trạng thái Backend qua GET /api/health.
 */
async function checkApiHealth() {
    return fetchJson('/api/health');
}

/**
 * Lấy danh sách danh mục từ API GET /api/categories.
 * Nếu lỗi và USE_MOCK_DATA đang bật, trả về kèm cờ cảnh báo rõ ràng (không âm thầm ẩn lỗi).
 */
async function loadCategoriesWithSource() {
    try {
        const result = await fetchJson('/api/categories');
        if (result && result.success && Array.isArray(result.data)) {
            return {
                categories: result.data,
                isDemo: false,
                notice: 'Danh mục đang lấy từ API Backend thực tế (/api/categories).'
            };
        }
        throw new Error('Phản hồi API /api/categories không đúng định dạng.');
    } catch (error) {
        if (APP_CONFIG.USE_MOCK_DATA && typeof MOCK_CATEGORIES !== 'undefined') {
            return {
                categories: MOCK_CATEGORIES.slice(),
                isDemo: true,
                errorMessage: error.message,
                notice: `Không kết nối được API /api/categories (${error.message}). Đang hiển thị dữ liệu mẫu cục bộ.`
            };
        }
        throw error;
    }
}

/**
 * Lấy chi tiết một danh mục theo ID qua GET /api/categories/:id.
 */
async function getCategoryById(categoryId) {
    const result = await fetchJson(`/api/categories/${encodeURIComponent(categoryId)}`);
    if (!result || !result.success) {
        throw new Error((result && result.message) || 'Không tìm thấy danh mục.');
    }
    return result.data;
}

/**
 * Helper tạo phần tử DOM an toàn (dùng textContent tránh chèn HTML trực tiếp).
 */
function createEl(tag, options = {}) {
    const el = document.createElement(tag);
    if (options.className) {
        el.className = options.className;
    }
    if (options.text !== undefined && options.text !== null) {
        el.textContent = String(options.text);
    }
    if (options.attrs) {
        Object.entries(options.attrs).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                el.setAttribute(key, String(value));
            }
        });
    }
    return el;
}

/**
 * Xóa toàn bộ nội dung con của phần tử DOM.
 */
function clearEl(element) {
    while (element && element.firstChild) {
        element.removeChild(element.firstChild);
    }
}

/**
 * Tạo khung ảnh sản phẩm tỷ lệ 3:4, tự động hiển thị placeholder trung tính nếu thiếu ảnh hoặc ảnh lỗi.
 */
function createProductImageFrame(imageUrl, altText) {
    const frame = createEl('div', { className: 'product-image-frame' });

    const renderPlaceholder = () => {
        clearEl(frame);
        frame.appendChild(createEl('div', {
            className: 'product-image-placeholder',
            text: 'Chưa có ảnh sản phẩm'
        }));
    };

    if (!imageUrl) {
        renderPlaceholder();
        return frame;
    }

    const img = createEl('img', {
        attrs: {
            src: imageUrl,
            alt: altText || 'Ảnh sản phẩm thời trang',
            loading: 'lazy'
        }
    });
    img.addEventListener('error', renderPlaceholder);
    frame.appendChild(img);
    return frame;
}

// Lấy danh sách sản phẩm
async function getProducts() {
    const result = await fetchJson('/api/products?limit=100');

    if (!result || !result.success || !Array.isArray(result.data)) {
        throw new Error('Không thể tải danh sách sản phẩm');
    }

    return result.data;
}

// Lấy chi tiết sản phẩm
async function getProductById(productId) {
    const result = await fetchJson('/api/products/' + productId);

    if (!result || !result.success || !result.data) {
        throw new Error('Không tìm thấy sản phẩm');
    }

    return result.data;
}

// Lấy danh sách biến thể của sản phẩm
async function getProductVariants(productId) {
    const result = await fetchJson(
        '/api/products/' + productId + '/variants'
    );

    if (!result || !result.success || !Array.isArray(result.data)) {
        throw new Error('Không thể tải biến thể sản phẩm');
    }

    return result.data;
}
