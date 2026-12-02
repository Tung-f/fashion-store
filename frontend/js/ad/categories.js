/* ==========================================================================
   TRANG QUẢN LÝ DANH MỤC (frontend/admin/categories.html)
   - Đọc danh sách từ GET /api/categories nếu Backend đang chạy.
   - Các thao tác Thêm/Sửa/Xóa hoạt động ở chế độ Demo giao diện vì Backend
     chưa triển khai POST/PUT/DELETE /api/categories.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", async () => {
  renderAdminLayout("categories", "Quản lý danh mục");

  const state = {
    categories: [],
    searchQuery: "",
    editingId: null,
    deletingId: null,
  };

  const tbody = document.getElementById("categories-table-body");
  const searchInput = document.getElementById("category-search-input");
  const addBtn = document.getElementById("add-category-btn");

  // Modal thêm / sửa
  const formModal = document.getElementById("category-modal");
  const formTitle = document.getElementById("category-modal-title");
  const categoryForm = document.getElementById("category-form");
  const nameInput = document.getElementById("category-name-input");
  const descInput = document.getElementById("category-desc-input");
  const cancelModalBtn = document.getElementById("cancel-category-modal-btn");

  // Modal xác nhận xóa
  const confirmModal = document.getElementById("confirm-delete-modal");
  const confirmText = document.getElementById("confirm-delete-text");
  const confirmDeleteBtn = document.getElementById("confirm-delete-btn");
  const cancelDeleteBtn = document.getElementById("cancel-delete-btn");

  // Hiển thị đang tải
  renderTableMessage("Đang tải danh sách danh mục...");

  try {
    const result = await loadCategoriesWithSource();
    state.categories = result.categories;

    showAdminMessage(
      "admin-status-bar",
      "Danh mục được tải từ SQL Server.",
      "success",
    );
  } catch (error) {
    showAdminMessage("admin-status-bar", error.message, "error");
    return;
  }

  renderCategoriesTable();

  searchInput.addEventListener("input", () => {
    state.searchQuery = searchInput.value.trim().toLowerCase();
    renderCategoriesTable();
  });

  addBtn.addEventListener("click", () => {
    state.editingId = null;
    formTitle.textContent = "Thêm danh mục mới ";
    nameInput.value = "";
    descInput.value = "";
    formModal.hidden = false;
    nameInput.focus();
  });

  cancelModalBtn.addEventListener("click", () => {
    formModal.hidden = true;
  });

  cancelDeleteBtn.addEventListener("click", () => {
    state.deletingId = null;
    confirmModal.hidden = true;
  });

  categoryForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const categoryName = nameInput.value.trim();
    const description = descInput.value.trim();

    if (!categoryName) {
      alert("Vui lòng nhập tên danh mục");
      return;
    }

    try {
      let url = "/api/categories";
      let method = "POST";

      // Nếu đang sửa danh mục
      if (state.editingId !== null) {
        url = url + "/" + state.editingId;
        method = "PUT";
      }

      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          CategoryName: categoryName,
          Description: description,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        alert(result.message);
        return;
      }

      alert("Lưu danh mục thành công");

      // Tải lại trang để lấy dữ liệu mới
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Không thể kết nối Backend");
    }
  });

  confirmDeleteBtn.addEventListener("click", async () => {
    if (state.deletingId === null) {
      return;
    }

    try {
      const response = await fetch("/api/categories/" + state.deletingId, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        alert(result.message);
        return;
      }

      alert("Xóa danh mục thành công");

      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Không thể kết nối Backend");
    }
  });

  function renderTableMessage(text) {
    clearEl(tbody);
    const tr = createEl("tr");
    const td = createEl("td", {
      text,
      attrs: { colspan: "4" },
    });
    td.style.textAlign = "center";
    td.style.color = "var(--color-text-secondary)";
    td.style.padding = "28px 12px";
    tr.appendChild(td);
    tbody.appendChild(tr);
  }

  function renderCategoriesTable() {
    const filtered = state.categories.filter((cat) => {
      if (!state.searchQuery) return true;
      const nameMatch = (cat.CategoryName || "")
        .toLowerCase()
        .includes(state.searchQuery);
      const descMatch = (cat.Description || "")
        .toLowerCase()
        .includes(state.searchQuery);
      return nameMatch || descMatch;
    });

    clearEl(tbody);

    if (filtered.length === 0) {
      renderTableMessage("Không tìm thấy danh mục phù hợp.");
      return;
    }

    filtered.forEach((cat) => {
      const tr = createEl("tr");
      tr.appendChild(createEl("td", { text: String(cat.CategoryID) }));
      tr.appendChild(createEl("td", { text: cat.CategoryName }));
      tr.appendChild(createEl("td", { text: cat.Description || "—" }));

      const actionTd = createEl("td");
      const actionWrap = createEl("div", { className: "table-actions" });

      const editBtn = createEl("button", {
        className: "btn btn-outline btn-sm",
        text: "Sửa",
        attrs: { type: "button" },
      });
      editBtn.addEventListener("click", () => {
        state.editingId = cat.CategoryID;
        formTitle.textContent = `Sửa danh mục #${cat.CategoryID} `;
        nameInput.value = cat.CategoryName || "";
        descInput.value = cat.Description || "";
        formModal.hidden = false;
        nameInput.focus();
      });

      const deleteBtn = createEl("button", {
        className: "btn btn-danger btn-sm",
        text: "Xóa",
        attrs: { type: "button" },
      });
      deleteBtn.addEventListener("click", () => {
        state.deletingId = cat.CategoryID;
        confirmText.textContent = `Bạn có chắc chắn muốn xóa danh mục "${cat.CategoryName}"?`;
        confirmModal.hidden = false;
        confirmDeleteBtn.focus();
      });

      actionWrap.appendChild(editBtn);
      actionWrap.appendChild(deleteBtn);
      actionTd.appendChild(actionWrap);
      tr.appendChild(actionTd);
      tbody.appendChild(tr);
    });
  }
});
