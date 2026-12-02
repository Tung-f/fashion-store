import * as Product from '../models/product.model.js';
import { getCategoryById } from '../models/category.model.js';
// Lấy danh sách sản phẩm
export async function getAllProducts(req, res) {
    try {
        const products = await Product.getAllProducts();

        return res.status(200).json({
            success: true,
            data: products
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
}

// Lấy chi tiết sản phẩm
export async function getProductById(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'ID sản phẩm không hợp lệ'
            });
        }

        const product = await Product.getProductById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy sản phẩm'
            });
        }

        return res.status(200).json({
            success: true,
            data: product
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
}

// Thêm sản phẩm mới
export async function createProduct(req, res) {
    try {
        const {
            CategoryID,
            ProductName,
            Description,
            Price,
            ImageURL
        } = req.body || {};

        // Kiểm tra danh mục
        if (!Number.isInteger(CategoryID) ||
            CategoryID <= 0 || CategoryID > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'CategoryID không hợp lệ'
            });
        }

        // Kiểm tra tên sản phẩm
        if (typeof ProductName !== 'string' ||
            ProductName.trim() === '' ||
            ProductName.trim().length > 150) {
            return res.status(400).json({
                success: false,
                message: 'Tên sản phẩm không hợp lệ'
            });
        }

        // Kiểm tra giá sản phẩm
        if (typeof Price !== 'number' ||
            !Number.isFinite(Price) ||
            Price < 0 || Price > 999999999999 ||
            Number(Price.toFixed(2)) !== Price) {
            return res.status(400).json({
                success: false,
                message: 'Giá sản phẩm không hợp lệ'
            });
        }

        // Kiểm tra mô tả
        if (Description != null && typeof Description !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Mô tả không hợp lệ'
            });
        }

        // Kiểm tra đường dẫn ảnh
        if (ImageURL != null &&
            (typeof ImageURL !== 'string' || ImageURL.length > 255)) {
            return res.status(400).json({
                success: false,
                message: 'Đường dẫn ảnh không hợp lệ'
            });
        }

        // Kiểm tra danh mục tồn tại
        const category = await getCategoryById(CategoryID);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy danh mục'
            });
        }

        const product = await Product.createProduct({
            CategoryID,
            ProductName: ProductName.trim(),
            Description: Description || null,
            Price,
            ImageURL: ImageURL || null
        });

        return res.status(201).json({
            success: true,
            message: 'Thêm sản phẩm thành công',
            data: product
        });

    } catch (error) {
        console.error(error);

        if (error.number === 547) {
            return res.status(409).json({
                success: false,
                message: 'Danh mục không còn tồn tại'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
}

// Cập nhật thông tin sản phẩm
export async function updateProduct(req, res) {
    try {
        const id = Number(req.params.id);

        const {
            CategoryID,
            ProductName,
            Description,
            Price,
            ImageURL
        } = req.body || {};

        // Kiểm tra ID sản phẩm
        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'ID sản phẩm không hợp lệ'
            });
        }

        // Kiểm tra danh mục
        if (!Number.isInteger(CategoryID) ||
            CategoryID <= 0 || CategoryID > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'CategoryID không hợp lệ'
            });
        }

        // Kiểm tra tên sản phẩm
        if (typeof ProductName !== 'string' ||
            ProductName.trim() === '' ||
            ProductName.trim().length > 150) {
            return res.status(400).json({
                success: false,
                message: 'Tên sản phẩm không hợp lệ'
            });
        }

        // Kiểm tra giá
        if (typeof Price !== 'number' ||
            !Number.isFinite(Price) ||
            Price < 0 || Price > 999999999999 ||
            Number(Price.toFixed(2)) !== Price) {
            return res.status(400).json({
                success: false,
                message: 'Giá sản phẩm không hợp lệ'
            });
        }

        if (Description != null && typeof Description !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Mô tả không hợp lệ'
            });
        }

        if (ImageURL != null &&
            (typeof ImageURL !== 'string' || ImageURL.length > 255)) {
            return res.status(400).json({
                success: false,
                message: 'Đường dẫn ảnh không hợp lệ'
            });
        }

        // Kiểm tra danh mục tồn tại
        const category = await getCategoryById(CategoryID);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy danh mục'
            });
        }

        // Cập nhật sản phẩm
        const product = await Product.updateProduct(id, {
            CategoryID,
            ProductName: ProductName.trim(),
            Description: Description || null,
            Price,
            ImageURL: ImageURL || null
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy sản phẩm'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Cập nhật sản phẩm thành công',
            data: product
        });

    } catch (error) {
        console.error(error);

        if (error.number === 547) {
            return res.status(409).json({
                success: false,
                message: 'Danh mục không còn tồn tại'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
}

// Thay đổi trạng thái kinh doanh
export async function updateProductStatus(req, res) {
    try {
        const id = Number(req.params.id);
        const { IsActive } = req.body || {};

        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'ID sản phẩm không hợp lệ'
            });
        }

        if (typeof IsActive !== 'boolean') {
            return res.status(400).json({
                success: false,
                message: 'IsActive phải là true hoặc false'
            });
        }

        const product = await Product.updateProductStatus(id, IsActive);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy sản phẩm'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Cập nhật trạng thái thành công',
            data: product
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
}
