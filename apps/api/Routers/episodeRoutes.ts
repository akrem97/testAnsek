import { Router } from 'express'
import {
  createEpisode,
  getEpisodes,
  getEpisodeBySlug,
  updateEpisode,
  deleteEpisode,
  getFeaturedEpisodes,
  getLatestEpisodes,
} from '../Controllers/episodeController'
import { protect } from '../middlewares/authMiddleware'
import admin from '../middlewares/adminMiddleware'

const router = Router()

router.get('/', getEpisodes)
router.get('/featured', getFeaturedEpisodes)
router.get('/latest', getLatestEpisodes)
router.get('/:slug', getEpisodeBySlug)
router.post('/', protect, admin, createEpisode)
router.put('/:id', protect, admin, updateEpisode)
router.delete('/:id', protect, admin, deleteEpisode)

export default router
