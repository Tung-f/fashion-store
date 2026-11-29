import * as categoryModel from '../models/category.model.js';

// Xử lý yêu cầu lấy danh sách danh mục
const getAllCategories = async (req, res) => {
    try {
        const categories = await categoryModel.getAllCategories();

        res.status(200).json({
            success: true,
            data: categories
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách danh mục'
        });
    }
};

export { getAllCategories };