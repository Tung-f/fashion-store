import express from 'express';
import * as categoryController from '../controllers/category.controller.js';

// Khởi tạo Router
const router = express.Router();

// API lấy tất cả danh mục
router.get('/', categoryController.getAllCategories);

export default router;