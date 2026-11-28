import sql from 'mssql';
import dotenv from 'dotenv';

// Đọc cấu hình từ file .env
dotenv.config();

// Cấu hình kết nối SQL Server
const config = {
    server: process.env.DB_SERVER,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,

    options: {
        encrypt: true,
        trustServerCertificate: true
    }
};

// Khởi tạo Connection Pool
const pool = new sql.ConnectionPool(config);

// Hàm kết nối cơ sở dữ liệu
const connectDB = async () => {
    try {
        await pool.connect();
        console.log('Ket noi SQL Server thanh cong!');
        return pool;
    } catch (error) {
        console.error('Loi ket noi SQL Server:', error.message);
        throw error;
    }
};

// Xuất các thành phần để sử dụng ở file khác
export { sql, pool, connectDB };