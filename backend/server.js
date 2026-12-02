import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./src/config/database.js";
import categoryRoutes from "./src/routes/category.routes.js";
import productRoutes from './src/routes/product.routes.js';
import variantRoutes from './src/routes/variant.routes.js';
// Đọc biến môi trường
dotenv.config();

// Khởi tạo ứng dụng Express
const app = express();

// Khai báo cổng hoạt động
const PORT = process.env.PORT || 3000;

// Middleware xử lý dữ liệu JSON
app.use(express.json());

// Middleware xử lý dữ liệu từ HTML Form
app.use(express.urlencoded({ extended: true }));

// Đăng ký API danh mục sản phẩm
app.use('/api/categories', categoryRoutes);

// Đăng ký API sản phẩm
app.use('/api/products', productRoutes);

// Đăng ký API biến thể sản phẩm
app.use('/api/variants', variantRoutes);

// Route kiểm tra Web Server
app.get("/", (req, res) => {
  res.send("Welcome to Fashion Store!");
});

// API kiểm tra trạng thái hệ thống
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Fashion Store API is running",
  });
});

// Hàm khởi động Server
const startServer = async () => {
  try {
    // Kết nối Database trước
    await connectDB();

    // Khởi động Web Server
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Khoi dong Server that bai:", error.message);
    process.exit(1);
  }
};


startServer();
