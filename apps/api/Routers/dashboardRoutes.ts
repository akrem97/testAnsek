import { Router } from 'express'
import { getDashboardStats } from '../Controllers/dashboardController'
import { protect } from '../middlewares/authMiddleware'
import admin from '../middlewares/adminMiddleware'

const router = Router()

router.get('/stats', protect, admin, getDashboardStats)

export default router
