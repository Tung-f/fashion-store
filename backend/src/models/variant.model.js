
import { pool, sql } from '../config/database.js';

// Lấy danh sách biến thể theo sản phẩm
async function getVariantsByProductId(productId) {
    const result = await pool.request()
        .input('ProductID', sql.Int, productId)
        .query(`
            SELECT *
            FROM dbo.ProductVariants
            WHERE ProductID = @ProductID
            ORDER BY VariantID
        `);

    return result.recordset;
}

// Lấy biến thể theo ID
async function getVariantById(id) {
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query(`
            SELECT *
            FROM dbo.ProductVariants
            WHERE VariantID = @id
        `);

    return result.recordset[0];
}

// Thêm biến thể
async function createVariant(variant) {
    const result = await pool.request()
        .input('ProductID', sql.Int, variant.ProductID)
        .input('Size', sql.NVarChar(20), variant.Size)
        .input('Color', sql.NVarChar(50), variant.Color)
        .input('StockQuantity', sql.Int, variant.StockQuantity)
        .query(`
            INSERT INTO dbo.ProductVariants
                (ProductID, Size, Color, StockQuantity)
            OUTPUT INSERTED.*
            VALUES
                (@ProductID, @Size, @Color, @StockQuantity)
        `);

    return result.recordset[0];
}

// Cập nhật biến thể
async function updateVariant(id, variant) {
    const result = await pool.request()
        .input('id', sql.Int, id)
        .input('Size', sql.NVarChar(20), variant.Size)
        .input('Color', sql.NVarChar(50), variant.Color)
        .input('StockQuantity', sql.Int, variant.StockQuantity)
        .query(`
            UPDATE dbo.ProductVariants
            SET Size = @Size,
                Color = @Color,
                StockQuantity = @StockQuantity
            OUTPUT INSERTED.*
            WHERE VariantID = @id
        `);

    return result.recordset[0];
}

// Xóa biến thể
async function deleteVariant(id) {
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query(`
            DELETE FROM dbo.ProductVariants
            WHERE VariantID = @id
        `);

    return result.rowsAffected[0];
}

export {
    getVariantsByProductId,
    getVariantById,
    createVariant,
    updateVariant,
    deleteVariant
};
