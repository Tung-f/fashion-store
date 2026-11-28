import { connectDB, pool } from './src/config/database.js';

const testDatabase = async () => {
    try {
        // Kết nối database
        await connectDB();

        // Truy vấn danh sách sản phẩm
        const result = await pool.request().query(`
            SELECT ProductID, ProductName, Price
            FROM dbo.Products
            ORDER BY ProductID
        `);

        // Hiển thị kết quả
        console.table(result.recordset);

        console.log('Tong so san pham:', result.recordset.length);

    } catch (error) {
        console.error('Kiem thu that bai:', error.message);
        process.exitCode = 1;
    } finally {
        // Đóng kết nối sau khi kiểm thử
        await pool.close();
    }
};

testDatabase();