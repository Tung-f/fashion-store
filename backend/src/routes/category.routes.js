import express from 'express';

import {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
} from '../controllers/category.controller.js';

const router = express.Router();

// Lấy tất cả danh mục
router.get('/', getAllCategories);

// Lấy danh mục theo ID
router.get('/:id', getCategoryById);

// Thêm danh mục
router.post('/', createCategory);

// Cập nhật danh mục
router.put('/:id', updateCategory);

// Xóa danh mục
router.delete('/:id', deleteCategory);

export default router;