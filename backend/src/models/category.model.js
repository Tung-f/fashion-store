import { pool } from '../config/database.js';

// Lấy tất cả danh mục sản phẩm
const getAllCategories = async () => {
    const result = await pool.request().query(`
        SELECT CategoryID, CategoryName, Description
        FROM dbo.Categories
        ORDER BY CategoryID
    `);

    return result.recordset;
};

export { getAllCategories };