import { pool, sql } from "../config/database.js";

// Lấy tất cả danh mục sản phẩm
const getAllCategories = async () => {
  const result = await pool.request().query(`
        SELECT CategoryID, CategoryName, Description
        FROM dbo.Categories
        ORDER BY CategoryID
    `);

  return result.recordset;
};
// Lấy danh mục theo ID
const getCategoryById = async (id) => {
  const result = await pool.request().input("id", sql.Int, id).query(`
            SELECT CategoryID, CategoryName, Description
            FROM dbo.Categories
            WHERE CategoryID = @id
        `);

  return result.recordset[0];
};
// Thêm danh mục sản phẩm mới
const createCategory = async (categoryName, description) => {
  const result = await pool
    .request()
    .input("categoryName", sql.NVarChar(100), categoryName)
    .input("description", sql.NVarChar(255), description).query(`
            INSERT INTO dbo.Categories (CategoryName, Description)
            OUTPUT INSERTED.CategoryID,
                   INSERTED.CategoryName,
                   INSERTED.Description
            VALUES (@categoryName, @description)
        `);

  return result.recordset[0];
};
// Cập nhật danh mục
const updateCategory = async (id, categoryName, description) => {
    const result = await pool.request()
        .input('id', sql.Int, id)
        .input('categoryName', sql.NVarChar(100), categoryName)
        .input('description', sql.NVarChar(255), description)
        .query(`
            UPDATE dbo.Categories
            SET CategoryName = @categoryName,
                Description = @description
            OUTPUT INSERTED.CategoryID,
                   INSERTED.CategoryName,
                   INSERTED.Description
            WHERE CategoryID = @id
        `);

    return result.recordset[0];
};

// Xóa danh mục
const deleteCategory = async (id) => {
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query(`
            DELETE FROM dbo.Categories
            WHERE CategoryID = @id
        `);

    return result.rowsAffected[0];
};
export { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory };
