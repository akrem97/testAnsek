import { Request, Response } from 'express'
import asyncHandler from '../utils/asyncHandler'
import Article from '../Models/Article'
import Category from '../Models/Category'
import User from '../Models/User'

export const getDashboardStats = asyncHandler(async (req: Request, res: Response) => {
  const now = new Date()

  // Basic counts
  const [totalArticles, totalCategories, totalUsers] = await Promise.all([
    Article.countDocuments(),
    Category.countDocuments(),
    User.countDocuments(),
  ])

  // Article status breakdown + total views in one aggregation
  const articleAgg = await Article.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        views: { $sum: '$views' },
      },
    },
  ])

  let published = 0
  let draft = 0
  let totalViews = 0
  for (const row of articleAgg) {
    if (row._id === 'published') published = row.count
    if (row._id === 'draft') draft = row.count
    totalViews += row.views
  }

  // Last 6 months: articles count + views per month
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1)
  const monthlyAgg = await Article.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
        articles: { $sum: 1 },
        visitors: { $sum: '$views' },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ])

  // Build last-6-months slots (fill missing months with 0)
  const arabicMonths = [
    'يناير',
    'فبراير',
    'مارس',
    'أبريل',
    'مايو',
    'يونيو',
    'يوليو',
    'أغسطس',
    'سبتمبر',
    'أكتوبر',
    'نوفمبر',
    'ديسمبر',
  ]
  const monthlyStats = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1)
    const yr = d.getFullYear()
    const mo = d.getMonth() + 1 // MongoDB $month is 1-based
    const found = monthlyAgg.find((r) => r._id.year === yr && r._id.month === mo)
    return {
      month: arabicMonths[mo - 1],
      articles: found?.articles ?? 0,
      visitors: found?.visitors ?? 0,
    }
  })

  // Top 5 articles by views
  const topArticles = await Article.find()
    .sort({ views: -1 })
    .limit(5)
    .populate('category', 'name')
    .select('title featuredImage views createdAt category')

  res.json({
    success: true,
    data: {
      counts: { totalArticles, totalCategories, totalUsers, totalViews, published, draft },
      monthlyStats,
      topArticles,
    },
  })
})
