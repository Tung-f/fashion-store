import { pool, sql } from '../config/database.js';

// Lấy danh sách tất cả sản phẩm
async function getAllProducts() {
    const result = await pool.request().query(`
        SELECT
            p.ProductID,
            p.ProductName,
            p.CategoryID,
            c.CategoryName,
            p.Description,
            p.Price,
            p.ImageURL,
            p.IsActive,
            p.CreatedAt
        FROM dbo.Products p
        INNER JOIN dbo.Categories c
            ON p.CategoryID = c.CategoryID
        ORDER BY p.ProductID
    `);

    return result.recordset;
}

// Lấy sản phẩm theo ID
async function getProductById(id) {
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query(`
            SELECT p.*, c.CategoryName
            FROM dbo.Products p
            INNER JOIN dbo.Categories c
                ON p.CategoryID = c.CategoryID
            WHERE p.ProductID = @id
        `);

    return result.recordset[0];
}

// Thêm sản phẩm mới
async function createProduct(product) {
    const result = await pool.request()
        .input('CategoryID', sql.Int, product.CategoryID)
        .input('ProductName', sql.NVarChar(150), product.ProductName)
        .input('Description', sql.NVarChar(sql.MAX), product.Description)
        .input('Price', sql.Decimal(18, 2), product.Price)
        .input('ImageURL', sql.NVarChar(255), product.ImageURL)
        .query(`
            INSERT INTO dbo.Products
                (CategoryID, ProductName, Description, Price, ImageURL)
            OUTPUT INSERTED.*
            VALUES
                (@CategoryID, @ProductName, @Description, @Price, @ImageURL)
        `);

    return result.recordset[0];
}

// Cập nhật thông tin sản phẩm
async function updateProduct(id, product) {
    const result = await pool.request()
        .input('id', sql.Int, id)
        .input('CategoryID', sql.Int, product.CategoryID)
        .input('ProductName', sql.NVarChar(150), product.ProductName)
        .input('Description', sql.NVarChar(sql.MAX), product.Description)
        .input('Price', sql.Decimal(18, 2), product.Price)
        .input('ImageURL', sql.NVarChar(255), product.ImageURL)
        .query(`
            UPDATE dbo.Products
            SET CategoryID = @CategoryID,
                ProductName = @ProductName,
                Description = @Description,
                Price = @Price,
                ImageURL = @ImageURL
            OUTPUT INSERTED.*
            WHERE ProductID = @id
        `);

    return result.recordset[0];
}

// Thay đổi trạng thái kinh doanh
async function updateProductStatus(id, isActive) {
    const result = await pool.request()
        .input('id', sql.Int, id)
        .input('IsActive', sql.Bit, isActive)
        .query(`
            UPDATE dbo.Products
            SET IsActive = @IsActive
            OUTPUT INSERTED.*
            WHERE ProductID = @id
        `);

    return result.recordset[0];
}

export { getAllProducts, getProductById, createProduct, updateProduct, updateProductStatus };