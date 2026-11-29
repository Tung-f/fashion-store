/* ==========================================================================
   TRANG THÔNG BÁO CHỨC NĂNG ĐANG PHÁT TRIỂN (KHU VỰC KHÁCH HÀNG)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', async () => {
    renderCustomerHeader();
    renderCustomerFooter();

    try {
        const catResult = await loadCategoriesWithSource();
        populateNavigationCategories(catResult.categories, '', '');
        updateDataSourceIndicator(
            catResult.isDemo
                ? `${catResult.notice} Trang này thuộc giai đoạn tiếp theo.`
                : 'Danh mục từ API Backend (/api/categories). Trang này thuộc giai đoạn tiếp theo (chức năng đang phát triển).',
            catResult.isDemo
        );
    } catch (error) {
        updateDataSourceIndicator(`Không thể tải danh mục (${error.message}). Chức năng đang phát triển.`, true);
    }
});
