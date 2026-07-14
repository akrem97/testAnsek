import { Router } from 'express'
import { getSettings, updateSettings } from '../Controllers/settingsController'
import { protect } from '../middlewares/authMiddleware'
import admin from '../middlewares/adminMiddleware'

const router = Router()

router.get('/', getSettings)
router.put('/', protect, admin, updateSettings)

export default router
