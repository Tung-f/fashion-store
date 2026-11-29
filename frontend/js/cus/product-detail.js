/* ==========================================================================
   TRANG CHI TIẾT SẢN PHẨM (product-detail.html)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', async () => {
    renderCustomerHeader();
    renderCustomerFooter();

    const mount = document.getElementById('product-detail-mount');
    const breadcrumbMount = document.getElementById('detail-breadcrumb');
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get('id'));

    // Tải danh mục để hiển thị Navigation và tên danh mục
    let categories = [];
    try {
        const catResult = await loadCategoriesWithSource();
        categories = catResult.categories;
        populateNavigationCategories(categories, '', 'detail');
        updateDataSourceIndicator(
            catResult.isDemo
                ? `${catResult.notice} Chi tiết sản phẩm đang dùng dữ liệu mẫu.`
                : 'Danh mục từ API Backend (/api/categories). Chi tiết sản phẩm và giỏ hàng đang chạy chế độ demo.',
            catResult.isDemo
        );
    } catch (error) {
        updateDataSourceIndicator(`Không thể tải danh mục từ Backend (${error.message}).`, true);
    }

    if (!Number.isInteger(productId) || productId <= 0) {
        renderNotFound(mount, 'Mã sản phẩm không hợp lệ.');
        return;
    }

    const product = (typeof MOCK_PRODUCTS !== 'undefined')
        ? MOCK_PRODUCTS.find((p) => p.ProductID === productId)
        : null;

    if (!product) {
        renderNotFound(mount, 'Không tìm thấy sản phẩm yêu cầu.');
        return;
    }

    const category = categories.find((c) => Number(c.CategoryID) === Number(product.CategoryID));
    const variants = (typeof MOCK_VARIANTS !== 'undefined')
        ? MOCK_VARIANTS.filter((v) => v.ProductID === product.ProductID)
        : [];

    document.title = `${product.ProductName} - FASHION STORE`;

    // Cập nhật Breadcrumb
    if (breadcrumbMount) {
        clearEl(breadcrumbMount);
        breadcrumbMount.appendChild(createEl('a', { text: 'Trang chủ', attrs: { href: 'index.html' } }));
        breadcrumbMount.appendChild(createEl('span', { text: '/' }));
        if (category) {
            breadcrumbMount.appendChild(createEl('a', {
                text: category.CategoryName,
                attrs: { href: `products.html?category=${encodeURIComponent(category.CategoryID)}` }
            }));
            breadcrumbMount.appendChild(createEl('span', { text: '/' }));
        }
        breadcrumbMount.appendChild(createEl('span', { text: product.ProductName }));
    }

    renderProductDetail(mount, product, category, variants);
});

function renderNotFound(container, message) {
    if (!container) return;
    clearEl(container);
    const box = createEl('div', { className: 'state-box' });
    box.appendChild(createEl('p', { text: message }));
    box.appendChild(createEl('a', {
        className: 'btn btn-outline btn-sm',
        text: 'Quay lại danh sách sản phẩm',
        attrs: { href: 'products.html' }
    }));
    container.appendChild(box);
}

function renderProductDetail(container, product, category, variants) {
    if (!container) return;
    clearEl(container);

    const layout = createEl('div', { className: 'product-detail-layout' });

    // Cột trái: Ảnh sản phẩm kích thước lớn (tỷ lệ 3:4)
    const mediaCol = createEl('div', { className: 'product-detail-media' });
    mediaCol.appendChild(createProductImageFrame(product.ImageURL, product.ProductName));

    // Cột phải: Thông tin sản phẩm và lựa chọn biến thể
    const infoCol = createEl('div', { className: 'product-detail-info' });
    infoCol.appendChild(createEl('p', {
        className: 'product-detail-category',
        text: category ? category.CategoryName : 'Thời trang'
    }));
    infoCol.appendChild(createEl('h1', {
        className: 'product-detail-title',
        text: product.ProductName
    }));
    infoCol.appendChild(createEl('p', {
        className: 'product-detail-price',
        text: formatCurrency(product.Price)
    }));
    infoCol.appendChild(createEl('p', {
        className: 'product-detail-desc',
        text: product.Description || 'Chưa có mô tả chi tiết cho sản phẩm này.'
    }));

    // Chọn biến thể đầu tiên còn hàng làm mặc định
    const inStockVariants = variants.filter((v) => v.StockQuantity > 0);
    let selectedVariant = inStockVariants.length > 0 ? inStockVariants[0] : (variants[0] || null);
    let selectedColor = selectedVariant ? selectedVariant.Color : '';
    let selectedSize = selectedVariant ? selectedVariant.Size : '';
    let quantity = 1;

    const sizes = Array.from(new Set(variants.map((v) => v.Size)));
    const colors = Array.from(new Set(variants.map((v) => v.Color)));

    const sizeWrap = createEl('div', { className: 'variant-section' });
    sizeWrap.appendChild(createEl('span', { className: 'variant-label', text: 'Kích thước' }));
    const sizeOptions = createEl('div', { className: 'variant-options' });
    sizeWrap.appendChild(sizeOptions);

    const colorWrap = createEl('div', { className: 'variant-section' });
    colorWrap.appendChild(createEl('span', { className: 'variant-label', text: 'Màu sắc' }));
    const colorOptions = createEl('div', { className: 'variant-options' });
    colorWrap.appendChild(colorOptions);

    const stockText = createEl('p', { className: 'stock-info' });

    // Số lượng mua
    const qtyWrap = createEl('div', { className: 'variant-section' });
    qtyWrap.appendChild(createEl('label', {
        className: 'variant-label',
        text: 'Số lượng mua',
        attrs: { for: 'detail-qty-input' }
    }));
    const qtyRow = createEl('div', { className: 'quantity-row' });
    const qtyControl = createEl('div', { className: 'quantity-control' });
    const minusBtn = createEl('button', {
        text: '-',
        attrs: { type: 'button', 'aria-label': 'Giảm số lượng' }
    });
    const qtyInput = createEl('input', {
        attrs: {
            id: 'detail-qty-input',
            type: 'number',
            min: '1',
            value: '1'
        }
    });
    const plusBtn = createEl('button', {
        text: '+',
        attrs: { type: 'button', 'aria-label': 'Tăng số lượng' }
    });
    qtyControl.appendChild(minusBtn);
    qtyControl.appendChild(qtyInput);
    qtyControl.appendChild(plusBtn);
    qtyRow.appendChild(qtyControl);
    qtyWrap.appendChild(qtyRow);

    const addCartBtn = createEl('button', {
        className: 'btn',
        text: 'Thêm vào giỏ hàng (Demo)',
        attrs: { type: 'button' }
    });

    const feedbackBox = createEl('div', {
        className: 'status-bar status-bar--demo',
        text: 'Lưu ý: API giỏ hàng (/api/cart) chưa được triển khai. Nút thêm vào giỏ đang chạy ở chế độ demo cục bộ.'
    });
    feedbackBox.style.marginTop = '14px';

    function findVariant(size, color) {
        return variants.find((v) => v.Size === size && v.Color === color) || null;
    }

    function syncVariantUi() {
        selectedVariant = findVariant(selectedSize, selectedColor)
            || variants.find((v) => v.Size === selectedSize && v.StockQuantity > 0)
            || variants.find((v) => v.Color === selectedColor && v.StockQuantity > 0)
            || null;

        if (selectedVariant) {
            selectedSize = selectedVariant.Size;
            selectedColor = selectedVariant.Color;
        }

        // Vẽ nút Size (vô hiệu hóa size hết hàng hoàn toàn)
        clearEl(sizeOptions);
        sizes.forEach((size) => {
            const hasStockForSize = variants.some((v) => v.Size === size && v.StockQuantity > 0);
            const btn = createEl('button', {
                className: selectedSize === size ? 'variant-btn variant-btn--selected' : 'variant-btn',
                text: size,
                attrs: { type: 'button' }
            });
            btn.disabled = !hasStockForSize;
            btn.addEventListener('click', () => {
                selectedSize = size;
                const match = findVariant(selectedSize, selectedColor);
                if (!match || match.StockQuantity <= 0) {
                    const firstValidColor = variants.find((v) => v.Size === selectedSize && v.StockQuantity > 0);
                    if (firstValidColor) selectedColor = firstValidColor.Color;
                }
                syncVariantUi();
            });
            sizeOptions.appendChild(btn);
        });

        // Vẽ nút Màu sắc (vô hiệu hóa màu hết hàng ở size đang chọn)
        clearEl(colorOptions);
        colors.forEach((color) => {
            const match = findVariant(selectedSize, color);
            const isAvailable = match ? match.StockQuantity > 0 : false;
            const btn = createEl('button', {
                className: selectedColor === color ? 'variant-btn variant-btn--selected' : 'variant-btn',
                text: color,
                attrs: { type: 'button' }
            });
            btn.disabled = !isAvailable;
            btn.addEventListener('click', () => {
                selectedColor = color;
                syncVariantUi();
            });
            colorOptions.appendChild(btn);
        });

        const stock = selectedVariant ? selectedVariant.StockQuantity : 0;
        const isProductActive = product.IsActive === true;

        if (!isProductActive) {
            stockText.className = 'stock-info stock-info--out';
            stockText.textContent = 'Sản phẩm hiện đang ngừng kinh doanh.';
        } else if (stock > 0) {
            stockText.className = 'stock-info';
            stockText.textContent = `Tình trạng kho: Còn ${stock} sản phẩm`;
        } else {
            stockText.className = 'stock-info stock-info--out';
            stockText.textContent = 'Tình trạng kho: Hết hàng';
        }

        const canBuy = isProductActive && stock > 0;
        if (quantity > stock && stock > 0) quantity = stock;
        if (quantity < 1) quantity = 1;

        qtyInput.max = String(Math.max(1, stock));
        qtyInput.value = String(quantity);
        qtyInput.disabled = !canBuy;
        minusBtn.disabled = !canBuy || quantity <= 1;
        plusBtn.disabled = !canBuy || quantity >= stock;
        addCartBtn.disabled = !canBuy;
    }

    minusBtn.addEventListener('click', () => {
        if (quantity > 1) {
            quantity -= 1;
            syncVariantUi();
        }
    });

    plusBtn.addEventListener('click', () => {
        const maxStock = selectedVariant ? selectedVariant.StockQuantity : 1;
        if (quantity < maxStock) {
            quantity += 1;
            syncVariantUi();
        }
    });

    qtyInput.addEventListener('change', () => {
        const maxStock = selectedVariant ? selectedVariant.StockQuantity : 1;
        const parsed = parseInt(qtyInput.value, 10);
        if (Number.isNaN(parsed) || parsed < 1) {
            quantity = 1;
        } else if (parsed > maxStock) {
            quantity = maxStock;
        } else {
            quantity = parsed;
        }
        syncVariantUi();
    });

    addCartBtn.addEventListener('click', () => {
        if (!selectedVariant || selectedVariant.StockQuantity <= 0) return;

        addItemToDemoCart({
            productId: product.ProductID,
            variantId: selectedVariant.VariantID,
            productName: product.ProductName,
            price: product.Price,
            size: selectedVariant.Size,
            color: selectedVariant.Color,
            imageUrl: product.ImageURL,
            quantity
        });

        feedbackBox.className = 'status-bar status-bar--success';
        feedbackBox.textContent = `Đã thêm ${quantity} sản phẩm "${product.ProductName}" (${selectedVariant.Size} - ${selectedVariant.Color}) vào giỏ hàng demo trên trình duyệt (chưa lưu vào SQL Server).`;
    });

    if (variants.length > 0) {
        infoCol.appendChild(sizeWrap);
        infoCol.appendChild(colorWrap);
    }
    infoCol.appendChild(stockText);
    infoCol.appendChild(qtyWrap);
    infoCol.appendChild(addCartBtn);
    infoCol.appendChild(feedbackBox);

    layout.appendChild(mediaCol);
    layout.appendChild(infoCol);
    container.appendChild(layout);

    syncVariantUi();
}
