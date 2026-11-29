/* ==========================================================================
   TRANG QUẢN LÝ SẢN PHẨM (frontend/admin/products.html)
   - Danh mục lấy từ GET /api/categories (hoặc dữ liệu mẫu nếu Backend tắt).
   - Sản phẩm dùng dữ liệu mẫu vì Backend chưa triển khai /api/products.
   - Chỉ sử dụng các trường đúng thiết kế Database: ProductID, CategoryID,
     ProductName, Description, Price, ImageURL, IsActive.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', async () => {
    renderAdminLayout('products', 'Quản lý sản phẩm');

    const state = {
        categories: [],
        products: typeof MOCK_PRODUCTS !== 'undefined' ? MOCK_PRODUCTS.map((item) => ({ ...item })) : [],
        searchQuery: '',
        categoryFilter: '',
        editingId: null,
        deletingId: null
    };

    const tbody = document.getElementById('products-table-body');
    const searchInput = document.getElementById('product-search-input');
    const categoryFilterSelect = document.getElementById('product-category-filter');
    const addBtn = document.getElementById('add-product-btn');

    // Modal thêm / sửa sản phẩm
    const formModal = document.getElementById('product-modal');
    const formTitle = document.getElementById('product-modal-title');
    const productForm = document.getElementById('product-form');
    const nameInput = document.getElementById('product-name-input');
    const categoryInput = document.getElementById('product-category-input');
    const priceInput = document.getElementById('product-price-input');
    const activeInput = document.getElementById('product-active-input');
    const imageInput = document.getElementById('product-image-input');
    const descInput = document.getElementById('product-desc-input');
    const cancelModalBtn = document.getElementById('cancel-product-modal-btn');

    // Modal xác nhận xóa
    const confirmModal = document.getElementById('confirm-delete-modal');
    const confirmText = document.getElementById('confirm-delete-text');
    const confirmDeleteBtn = document.getElementById('confirm-delete-btn');
    const cancelDeleteBtn = document.getElementById('cancel-delete-btn');

    try {
        const catResult = await loadCategoriesWithSource();
        state.categories = catResult.categories;
        showAdminMessage(
            'admin-status-bar',
            catResult.isDemo
                ? `${catResult.notice} Dữ liệu sản phẩm đang ở chế độ demo cục bộ (API /api/products chưa triển khai).`
                : 'Danh mục từ API Backend (/api/categories). Dữ liệu sản phẩm và các thao tác Thêm/Sửa/Xóa đang chạy chế độ demo cục bộ (API /api/products chưa triển khai).',
            catResult.isDemo ? 'error' : 'demo'
        );
    } catch (error) {
        showAdminMessage('admin-status-bar', `Lỗi tải danh mục: ${error.message}`, 'error');
    }

    populateCategoryDropdowns();
    renderProductsTable();

    searchInput.addEventListener('input', () => {
        state.searchQuery = searchInput.value.trim().toLowerCase();
        renderProductsTable();
    });

    categoryFilterSelect.addEventListener('change', () => {
        state.categoryFilter = categoryFilterSelect.value;
        renderProductsTable();
    });

    addBtn.addEventListener('click', () => {
        state.editingId = null;
        formTitle.textContent = 'Thêm sản phẩm mới (Demo)';
        nameInput.value = '';
        if (state.categories.length > 0) {
            categoryInput.value = String(state.categories[0].CategoryID);
        }
        priceInput.value = '';
        activeInput.value = 'true';
        imageInput.value = '';
        descInput.value = '';
        formModal.hidden = false;
        nameInput.focus();
    });

    cancelModalBtn.addEventListener('click', () => {
        formModal.hidden = true;
    });

    cancelDeleteBtn.addEventListener('click', () => {
        state.deletingId = null;
        confirmModal.hidden = true;
    });

    productForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const productName = nameInput.value.trim();
        const categoryId = Number(categoryInput.value);
        const price = Number(priceInput.value);
        const isActive = activeInput.value === 'true';
        const imageUrl = imageInput.value.trim();
        const description = descInput.value.trim();

        if (!productName || !Number.isInteger(categoryId) || categoryId <= 0 || Number.isNaN(price) || price < 0) {
            showAdminMessage('admin-status-bar', 'Vui lòng nhập đầy đủ Tên sản phẩm, Danh mục và Giá bán hợp lệ.', 'error');
            return;
        }

        if (state.editingId === null) {
            const nextId = state.products.reduce((max, p) => Math.max(max, Number(p.ProductID) || 0), 0) + 1;
            state.products.unshift({
                ProductID: nextId,
                CategoryID: categoryId,
                ProductName: productName,
                Description: description,
                Price: price,
                ImageURL: imageUrl,
                IsActive: isActive
            });
            showAdminMessage(
                'admin-status-bar',
                `Đã thêm sản phẩm "${productName}" ở chế độ demo giao diện (chưa lưu vào SQL Server).`,
                'success'
            );
        } else {
            const target = state.products.find((p) => Number(p.ProductID) === Number(state.editingId));
            if (target) {
                target.ProductName = productName;
                target.CategoryID = categoryId;
                target.Price = price;
                target.IsActive = isActive;
                target.ImageURL = imageUrl;
                target.Description = description;
                showAdminMessage(
                    'admin-status-bar',
                    `Đã cập nhật sản phẩm "${productName}" ở chế độ demo giao diện (chưa lưu vào SQL Server).`,
                    'success'
                );
            }
        }

        formModal.hidden = true;
        renderProductsTable();
    });

    confirmDeleteBtn.addEventListener('click', () => {
        if (state.deletingId === null) return;
        const target = state.products.find((p) => Number(p.ProductID) === Number(state.deletingId));
        state.products = state.products.filter((p) => Number(p.ProductID) !== Number(state.deletingId));
        confirmModal.hidden = true;
        state.deletingId = null;
        renderProductsTable();
        showAdminMessage(
            'admin-status-bar',
            `Đã xóa sản phẩm "${target ? target.ProductName : ''}" khỏi danh sách demo (chưa xóa trong SQL Server).`,
            'success'
        );
    });

    function populateCategoryDropdowns() {
        clearEl(categoryFilterSelect);
        categoryFilterSelect.appendChild(createEl('option', { text: 'Tất cả danh mục', attrs: { value: '' } }));

        clearEl(categoryInput);
        state.categories.forEach((cat) => {
            categoryFilterSelect.appendChild(createEl('option', {
                text: cat.CategoryName,
                attrs: { value: String(cat.CategoryID) }
            }));
            categoryInput.appendChild(createEl('option', {
                text: cat.CategoryName,
                attrs: { value: String(cat.CategoryID) }
            }));
        });
    }

    function getCategoryName(categoryId) {
        const found = state.categories.find((c) => Number(c.CategoryID) === Number(categoryId));
        return found ? found.CategoryName : `ID ${categoryId}`;
    }

    function createThumbnailCell(imageUrl, productName) {
        const td = createEl('td');
        if (!imageUrl) {
            td.appendChild(createEl('div', {
                className: 'admin-thumb-placeholder',
                text: 'Chưa có ảnh'
            }));
            return td;
        }
        const img = createEl('img', {
            className: 'admin-thumb',
            attrs: { src: imageUrl, alt: productName }
        });
        img.addEventListener('error', () => {
            clearEl(td);
            td.appendChild(createEl('div', {
                className: 'admin-thumb-placeholder',
                text: 'Chưa có ảnh'
            }));
        });
        td.appendChild(img);
        return td;
    }

    function renderProductsTable() {
        const filtered = state.products.filter((product) => {
            if (state.categoryFilter && Number(product.CategoryID) !== Number(state.categoryFilter)) {
                return false;
            }
            if (state.searchQuery && !(product.ProductName || '').toLowerCase().includes(state.searchQuery)) {
                return false;
            }
            return true;
        });

        clearEl(tbody);

        if (filtered.length === 0) {
            const tr = createEl('tr');
            const td = createEl('td', {
                text: 'Không tìm thấy sản phẩm phù hợp.',
                attrs: { colspan: '7' }
            });
            td.style.textAlign = 'center';
            td.style.padding = '28px 12px';
            td.style.color = 'var(--color-text-secondary)';
            tr.appendChild(td);
            tbody.appendChild(tr);
            return;
        }

        filtered.forEach((product) => {
            const tr = createEl('tr');
            tr.appendChild(createEl('td', { text: String(product.ProductID) }));
            tr.appendChild(createThumbnailCell(product.ImageURL, product.ProductName));
            tr.appendChild(createEl('td', { text: product.ProductName }));
            tr.appendChild(createEl('td', { text: getCategoryName(product.CategoryID) }));
            tr.appendChild(createEl('td', { text: formatCurrency(product.Price) }));

            const statusTd = createEl('td');
            const isActive = Boolean(product.IsActive);
            statusTd.appendChild(createEl('span', {
                className: isActive ? 'status-label status-label--active' : 'status-label status-label--inactive',
                text: isActive ? 'Đang bán' : 'Ngừng bán'
            }));
            tr.appendChild(statusTd);

            const actionTd = createEl('td');
            const actionWrap = createEl('div', { className: 'table-actions' });

            const editBtn = createEl('button', {
                className: 'btn btn-outline btn-sm',
                text: 'Sửa',
                attrs: { type: 'button' }
            });
            editBtn.addEventListener('click', () => {
                state.editingId = product.ProductID;
                formTitle.textContent = `Sửa sản phẩm #${product.ProductID} (Demo)`;
                nameInput.value = product.ProductName || '';
                categoryInput.value = String(product.CategoryID);
                priceInput.value = String(product.Price);
                activeInput.value = Boolean(product.IsActive) ? 'true' : 'false';
                imageInput.value = product.ImageURL || '';
                descInput.value = product.Description || '';
                formModal.hidden = false;
                nameInput.focus();
            });

            const toggleBtn = createEl('button', {
                className: 'btn btn-outline btn-sm',
                text: isActive ? 'Ngừng bán' : 'Mở bán',
                attrs: { type: 'button' }
            });
            toggleBtn.addEventListener('click', () => {
                product.IsActive = !isActive;
                renderProductsTable();
                showAdminMessage(
                    'admin-status-bar',
                    `Đã chuyển trạng thái "${product.ProductName}" sang ${product.IsActive ? 'Đang bán (IsActive = true)' : 'Ngừng bán (IsActive = false)'} ở chế độ demo (chưa lưu vào SQL Server).`,
                    'success'
                );
            });

            const deleteBtn = createEl('button', {
                className: 'btn btn-danger btn-sm',
                text: 'Xóa',
                attrs: { type: 'button' }
            });
            deleteBtn.addEventListener('click', () => {
                state.deletingId = product.ProductID;
                confirmText.textContent = `Bạn có chắc chắn muốn xóa sản phẩm "${product.ProductName}" (ID: ${product.ProductID}) khỏi chế độ demo?`;
                confirmModal.hidden = false;
                confirmDeleteBtn.focus();
            });

            actionWrap.appendChild(editBtn);
            actionWrap.appendChild(toggleBtn);
            actionWrap.appendChild(deleteBtn);
            actionTd.appendChild(actionWrap);
            tr.appendChild(actionTd);

            tbody.appendChild(tr);
        });
    }
});
