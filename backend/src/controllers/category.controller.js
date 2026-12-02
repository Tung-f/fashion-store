import * as Category from '../models/category.model.js';
// Xử lý yêu cầu lấy danh sách danh mục
const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.getAllCategories();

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
        const category = await Category.getCategoryById(id);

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
// Kiểm tra ID hợp lệ
const isValidId = (id) => {
    return /^\d+$/.test(id)
        && Number.isInteger(Number(id))
        && Number(id) > 0
        && Number(id) <= 2147483647;
};

// Kiểm tra dữ liệu danh mục
const validateCategory = (body) => {
    const { CategoryName, Description } = body ?? {};

    if (
        typeof CategoryName !== 'string' ||
        CategoryName.trim().length === 0
    ) {
        return 'Tên danh mục không được để trống';
    }

    if (CategoryName.trim().length > 100) {
        return 'Tên danh mục không được vượt quá 100 ký tự';
    }

    if (
        Description !== undefined &&
        Description !== null &&
        (
            typeof Description !== 'string' ||
            Description.length > 255
        )
    ) {
        return 'Mô tả không hợp lệ hoặc vượt quá 255 ký tự';
    }

    return null;
};
// Thêm danh mục mới
const createCategory = async (req, res) => {
    try {
        const error = validateCategory(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error
            });
        }

        const { CategoryName, Description } = req.body;

        const category = await Category.createCategory(
            CategoryName.trim(),
            Description?.trim() || null
        );

        return res.status(201).json({
            success: true,
            message: 'Thêm danh mục thành công',
            data: category
        });

    } catch (error) {
        // Lỗi trùng dữ liệu UNIQUE trong SQL Server
        if (error.number === 2627 || error.number === 2601) {
            return res.status(409).json({
                success: false,
                message: 'Tên danh mục đã tồn tại'
            });
        }

        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
};
// Cập nhật danh mục
const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidId(id)) {
            return res.status(400).json({
                success: false,
                message: 'ID danh mục không hợp lệ'
            });
        }

        const error = validateCategory(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error
            });
        }

        const { CategoryName, Description } = req.body;

        const category = await Category.updateCategory(
            Number(id),
            CategoryName.trim(),
            Description?.trim() || null
        );

        if (!category) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy danh mục'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Cập nhật danh mục thành công',
            data: category
        });

    } catch (error) {
        if (error.number === 2627 || error.number === 2601) {
            return res.status(409).json({
                success: false,
                message: 'Tên danh mục đã tồn tại'
            });
        }

        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
};
// Xóa danh mục
const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidId(id)) {
            return res.status(400).json({
                success: false,
                message: 'ID danh mục không hợp lệ'
            });
        }

        const affectedRows = await Category.deleteCategory(
            Number(id)
        );

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy danh mục'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Xóa danh mục thành công'
        });

    } catch (error) {
        // Danh mục đang được sản phẩm tham chiếu
        if (error.number === 547) {
            return res.status(409).json({
                success: false,
                message: 'Không thể xóa danh mục đang chứa sản phẩm'
            });
        }

        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
};
export { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory };