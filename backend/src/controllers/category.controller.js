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
// Lấy chi tiết danh mục
const getCategoryById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        // Kiểm tra ID hợp lệ
        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'ID không hợp lệ'
            });
        }

        // Gọi Model
        const category = await categoryModel.getCategoryById(id);

        // Kiểm tra danh mục có tồn tại không
        if (!category) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy danh mục'
            });
        }

        // Trả về kết quả
        return res.status(200).json({
            success: true,
            data: category
        });

    } catch (error) {
        console.error(error.message);

        return res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy chi tiết danh mục'
        });
    }
};

export { getAllCategories, getCategoryById };