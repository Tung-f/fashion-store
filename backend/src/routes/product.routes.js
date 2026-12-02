
import express from 'express';

import {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    updateProductStatus
} from '../controllers/product.controller.js';

import { getVariantsByProductId }
    from '../controllers/variant.controller.js';

const router = express.Router();

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.patch('/:id/status', updateProductStatus);

router.get('/:id/variants', getVariantsByProductId);

export default router;
