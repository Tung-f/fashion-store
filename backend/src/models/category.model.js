import { pool, sql } from '../config/database.js';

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
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query(`
            SELECT CategoryID, CategoryName, Description
            FROM dbo.Categories
            WHERE CategoryID = @id
        `);

    return result.recordset[0];
};
export { getAllCategories, getCategoryById };