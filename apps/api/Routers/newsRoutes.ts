import { Router } from 'express';
import multer from 'multer';
import { storageFor, imageFilter, limits } from '../Config/multerConfig';
import { createArticle, getArticles, getArticleBySlug, updateArticle, deleteArticle, getTrendingArticles, getFeaturedArticles } from '../Controllers/articleController';
import { validateArticle } from '../validations/validators';
import { protect } from '../middlewares/authMiddleware';

const router = Router();
const upload = multer({ storage: storageFor('news'), fileFilter: imageFilter, limits });

/**
 * @swagger
 * /api/news:
 *   get:
 *     summary: Get all articles with pagination and filtering
 *     tags: [News]
 *     parameters:
 *       - name: page
 *         in: query
 *         schema:
 *           type: integer
 *       - name: limit
 *         in: query
 *         schema:
 *           type: integer
 *       - name: category
 *         in: query
 *         schema:
 *           type: string
 *       - name: search
 *         in: query
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Articles list
 */
router.get('/', getArticles);
router.get('/trending', getTrendingArticles);
router.get('/featured', getFeaturedArticles);
router.get('/:slug', getArticleBySlug);
router.post('/', protect, upload.fields([{ name: 'featuredImage' }, { name: 'galleryImages', maxCount: 5 }]), validateArticle, createArticle);
router.put('/:id', protect, upload.fields([{ name: 'featuredImage' }, { name: 'galleryImages', maxCount: 5 }]), updateArticle);
router.delete('/:id', protect, deleteArticle);

export default router;
