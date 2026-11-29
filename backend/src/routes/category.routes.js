import express from 'express';
import * as categoryController from '../controllers/category.controller.js';

const router = express.Router();

// Lấy tất cả danh mục
router.get('/', categoryController.getAllCategories);

// Lấy danh mục theo ID
router.get('/:id', categoryController.getCategoryById);

export default router;