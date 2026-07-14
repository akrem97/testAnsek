import { Router } from 'express';
import multer from 'multer';
import { storageFor, imageFilter, limits } from '../Config/multerConfig';
import { createCategory, getCategories, getCategoryBySlug, updateCategory, deleteCategory } from '../Controllers/categoryController';
import { protect } from '../middlewares/authMiddleware';
import admin from '../middlewares/adminMiddleware';

const router = Router();
const upload = multer({ storage: storageFor('news'), fileFilter: imageFilter, limits });

router.get('/', getCategories);
router.get('/:slug', getCategoryBySlug);
router.post('/', protect, admin, upload.single('image'), createCategory);
router.put('/:id', protect, admin, upload.single('image'), updateCategory);
router.delete('/:id', protect, admin, deleteCategory);

export default router;
