
import express from 'express';

import {
    getVariantById,
    createVariant,
    updateVariant,
    deleteVariant
} from '../controllers/variant.controller.js';

const router = express.Router();

router.get('/:id', getVariantById);
router.post('/', createVariant);
router.put('/:id', updateVariant);
router.delete('/:id', deleteVariant);

export default router;
