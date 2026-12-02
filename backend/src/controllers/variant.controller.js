import * as Variant from '../models/variant.model.js';
import { getProductById } from '../models/product.model.js';

export async function getVariantsByProductId(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'ID sản phẩm không hợp lệ'
            });
        }

        const product = await getProductById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy sản phẩm'
            });
        }

        const variants = await Variant.getVariantsByProductId(id);

        return res.status(200).json({
            success: true,
            data: variants
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
}

export async function getVariantById(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'ID biến thể không hợp lệ'
            });
        }

        const variant = await Variant.getVariantById(id);

        if (!variant) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy biến thể'
            });
        }

        return res.status(200).json({
            success: true,
            data: variant
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
}

export async function createVariant(req, res) {
    try {
        const {
            ProductID,
            Size,
            Color,
            StockQuantity
        } = req.body || {};

        if (!Number.isInteger(ProductID) ||
            ProductID <= 0 || ProductID > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'ProductID không hợp lệ'
            });
        }

        if (typeof Size !== 'string' ||
            Size.trim() === '' || Size.trim().length > 20) {
            return res.status(400).json({
                success: false,
                message: 'Kích thước không hợp lệ'
            });
        }

        if (typeof Color !== 'string' ||
            Color.trim() === '' || Color.trim().length > 50) {
            return res.status(400).json({
                success: false,
                message: 'Màu sắc không hợp lệ'
            });
        }

        if (!Number.isInteger(StockQuantity) ||
            StockQuantity < 0 || StockQuantity > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'Số lượng tồn kho không hợp lệ'
            });
        }

        const product = await getProductById(ProductID);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy sản phẩm'
            });
        }

        const variant = await Variant.createVariant({
            ProductID,
            Size: Size.trim(),
            Color: Color.trim(),
            StockQuantity
        });

        return res.status(201).json({
            success: true,
            message: 'Thêm biến thể thành công',
            data: variant
        });

    } catch (error) {
        console.error(error);

        if (error.number === 2627 || error.number === 2601) {
            return res.status(409).json({
                success: false,
                message: 'Biến thể đã tồn tại'
            });
        }

        if (error.number === 547) {
            return res.status(409).json({
                success: false,
                message: 'Sản phẩm không còn tồn tại'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
}

export async function updateVariant(req, res) {
    try {
        const id = Number(req.params.id);
        const { Size, Color, StockQuantity } = req.body || {};

        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'ID biến thể không hợp lệ'
            });
        }

        if (typeof Size !== 'string' ||
            Size.trim() === '' || Size.trim().length > 20) {
            return res.status(400).json({
                success: false,
                message: 'Kích thước không hợp lệ'
            });
        }

        if (typeof Color !== 'string' ||
            Color.trim() === '' || Color.trim().length > 50) {
            return res.status(400).json({
                success: false,
                message: 'Màu sắc không hợp lệ'
            });
        }

        if (!Number.isInteger(StockQuantity) ||
            StockQuantity < 0 || StockQuantity > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'Số lượng tồn kho không hợp lệ'
            });
        }

        const variant = await Variant.updateVariant(id, {
            Size: Size.trim(),
            Color: Color.trim(),
            StockQuantity
        });

        if (!variant) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy biến thể'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Cập nhật biến thể thành công',
            data: variant
        });

    } catch (error) {
        console.error(error);

        if (error.number === 2627 || error.number === 2601) {
            return res.status(409).json({
                success: false,
                message: 'Biến thể đã tồn tại'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
}

export async function deleteVariant(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({
                success: false,
                message: 'ID biến thể không hợp lệ'
            });
        }

        const result = await Variant.deleteVariant(id);

        if (result === 0) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy biến thể'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Xóa biến thể thành công'
        });

    } catch (error) {
        console.error(error);

        if (error.number === 547) {
            return res.status(409).json({
                success: false,
                message: 'Biến thể đang được sử dụng, không thể xóa'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Lỗi máy chủ'
        });
    }
}
