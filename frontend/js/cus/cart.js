/* ==========================================================================
   TRANG GIỎ HÀNG DEMO CỤC BỘ (cart.html)
   API giỏ hàng (/api/cart) chưa triển khai nên dữ liệu lưu tạm trên trình duyệt.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', async () => {
    renderCustomerHeader();
    renderCustomerFooter();

    try {
        const catResult = await loadCategoriesWithSource();
        populateNavigationCategories(catResult.categories, '', 'cart');
        updateDataSourceIndicator(
            catResult.isDemo
                ? `${catResult.notice} Giỏ hàng đang dùng dữ liệu demo cục bộ.`
                : 'Danh mục từ API Backend (/api/categories). Giỏ hàng đang chạy ở chế độ demo cục bộ (API /api/cart chưa triển khai).',
            catResult.isDemo
        );
    } catch (error) {
        updateDataSourceIndicator(`Không thể tải danh mục (${error.message}). Giỏ hàng đang chạy chế độ demo cục bộ.`, true);
    }

    renderCart();
});

function renderCart() {
    const mount = document.getElementById('cart-mount');
    if (!mount) return;
    clearEl(mount);

    const items = getDemoCartItems();
    if (items.length === 0) {
        const empty = createEl('div', { className: 'state-box' });
        empty.appendChild(createEl('p', { text: 'Giỏ hàng demo hiện đang trống.' }));
        empty.appendChild(createEl('a', {
            className: 'btn btn-outline btn-sm',
            text: 'Tiếp tục xem sản phẩm',
            attrs: { href: 'products.html' }
        }));
        mount.appendChild(empty);
        return;
    }

    const tableWrap = createEl('div', { className: 'table-responsive' });
    const table = createEl('table', { className: 'data-table' });
    const thead = createEl('thead');
    const headRow = createEl('tr');
    ['Sản phẩm', 'Phân loại', 'Đơn giá', 'Số lượng', 'Thành tiền', 'Thao tác'].forEach((title) => {
        headRow.appendChild(createEl('th', { text: title }));
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = createEl('tbody');
    let total = 0;

    items.forEach((item, index) => {
        const lineTotal = (Number(item.price) || 0) * (Number(item.quantity) || 0);
        total += lineTotal;

        const row = createEl('tr');
        const nameCell = createEl('td');
        nameCell.appendChild(createEl('a', {
            text: item.productName,
            attrs: { href: `product-detail.html?id=${encodeURIComponent(item.productId)}` }
        }));

        const variantCell = createEl('td', { text: `${item.size} / ${item.color}` });
        const priceCell = createEl('td', { text: formatCurrency(item.price) });
        const qtyCell = createEl('td', { text: String(item.quantity) });
        const subtotalCell = createEl('td', { text: formatCurrency(lineTotal) });

        const actionCell = createEl('td');
        const removeBtn = createEl('button', {
            className: 'btn btn-danger btn-sm',
            text: 'Xóa',
            attrs: { type: 'button' }
        });
        removeBtn.addEventListener('click', () => {
            const current = getDemoCartItems();
            current.splice(index, 1);
            saveDemoCartItems(current);
            updateHeaderCartBadge();
            renderCart();
        });
        actionCell.appendChild(removeBtn);

        row.appendChild(nameCell);
        row.appendChild(variantCell);
        row.appendChild(priceCell);
        row.appendChild(qtyCell);
        row.appendChild(subtotalCell);
        row.appendChild(actionCell);
        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    tableWrap.appendChild(table);
    mount.appendChild(tableWrap);

    const summary = createEl('div', { className: 'catalog-header' });
    summary.style.marginTop = '20px';
    summary.style.borderBottom = 'none';
    summary.appendChild(createEl('strong', { text: `Tổng cộng tạm tính: ${formatCurrency(total)}` }));
    const clearBtn = createEl('button', {
        className: 'btn btn-outline btn-sm',
        text: 'Xóa toàn bộ giỏ hàng demo',
        attrs: { type: 'button' }
    });
    clearBtn.addEventListener('click', () => {
        saveDemoCartItems([]);
        updateHeaderCartBadge();
        renderCart();
    });
    summary.appendChild(clearBtn);
    mount.appendChild(summary);
}
