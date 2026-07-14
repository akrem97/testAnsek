import { Router } from 'express';
import { createSubcategory, getSubcategories, getSubcategoryBySlug, updateSubcategory, deleteSubcategory } from '../Controllers/subcategoryController';
import { protect } from '../middlewares/authMiddleware';
import admin from '../middlewares/adminMiddleware';

const router = Router();

router.get('/', getSubcategories);
router.get('/:slug', getSubcategoryBySlug);
router.post('/', protect, admin, createSubcategory);
router.put('/:id', protect, admin, updateSubcategory);
router.delete('/:id', protect, admin, deleteSubcategory);

export default router;
