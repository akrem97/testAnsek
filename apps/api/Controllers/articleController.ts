import { Request, Response } from 'express'
import asyncHandler from '../utils/asyncHandler'
import ApiError from '../utils/ApiError'
import Article from '../Models/Article'
import slugify from '../utils/slugify'
import { deleteFile } from '../utils/fileHelper'

export const createArticle = asyncHandler(async (req: Request, res: Response) => {
  const {
    title,
    shortDescription,
    fullDescription,
    content,
    category,
    subCategory,
    tags,
    isFeatured,
    status,
    metaTitle,
    metaDescription,
    keywords,
  } = req.body
  if (!title || !content) throw new ApiError('Title and content are required', 400)
  const slug = slugify(title)
  const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined
  const featuredImage = files?.featuredImage
    ? `uploads/news/${files.featuredImage[0].filename}`
    : undefined
  const galleryImages = files?.galleryImages
    ? files.galleryImages.map((f) => `uploads/news/${f.filename}`)
    : []
  const article = await Article.create({
    title,
    slug,
    shortDescription,
    fullDescription,
    content,
    category,
    subCategory,
    tags: tags ? tags.split(',') : [],
    featuredImage,
    galleryImages,
    author: req.user!.id,
    isFeatured: isFeatured === 'true',
    status: status || 'draft',
    metaTitle,
    metaDescription,
    keywords: keywords ? keywords.split(',') : [],
  })
  res.status(201).json({ success: true, message: 'Article created successfully', data: article })
})

export const getArticles = asyncHandler(async (req: Request, res: Response) => {
  const { page = 1, limit = 10, category, status, search } = req.query
  const skip = (Number(page) - 1) * Number(limit)
  const filter: Record<string, unknown> = {}
  if (status && status !== 'all') filter.status = status
  if (category) filter.category = category
  if (search)
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } },
    ]
  const articles = await Article.find(filter)
    .populate('author category subCategory')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit))
  const total = await Article.countDocuments(filter)
  res.json({
    success: true,
    data: articles,
    pagination: { page, limit, total, pages: Math.ceil(total / Number(limit)) },
  })
})

export const getArticleBySlug = asyncHandler(async (req: Request, res: Response) => {
  const article = await Article.findOne({ slug: req.params.slug }).populate(
    'author category subCategory'
  )
  if (!article) throw new ApiError('Article not found', 404)
  article.views = (article.views || 0) + 1
  await article.save()
  res.json({ success: true, data: article })
})

export const updateArticle = asyncHandler(async (req: Request, res: Response) => {
  const article = await Article.findById(req.params.id)
  if (!article) throw new ApiError('Article not found', 404)
  if (article.author?.toString() !== req.user!.id && req.user!.role !== 'admin')
    throw new ApiError('Not authorized', 403)
  const update: Record<string, unknown> = { ...req.body }
  if (req.body.title) update.slug = slugify(req.body.title)
  const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined
  if (files?.featuredImage) update.featuredImage = `uploads/news/${files.featuredImage[0].filename}`
  const updated = await Article.findByIdAndUpdate(req.params.id, update, { new: true }).populate(
    'author category subCategory'
  )
  res.json({ success: true, message: 'Article updated', data: updated })
})

export const deleteArticle = asyncHandler(async (req: Request, res: Response) => {
  const article = await Article.findById(req.params.id)
  if (!article) throw new ApiError('Article not found', 404)
  if (article.author?.toString() !== req.user!.id && req.user!.role !== 'admin')
    throw new ApiError('Not authorized', 403)
  if (article.featuredImage) deleteFile(article.featuredImage)
  article.galleryImages.forEach((img) => deleteFile(img))
  await Article.findByIdAndDelete(req.params.id)
  res.json({ success: true, message: 'Article deleted' })
})

export const getTrendingArticles = asyncHandler(async (req: Request, res: Response) => {
  const articles = await Article.find({ status: 'published' }).sort({ views: -1 }).limit(10)
  res.json({ success: true, data: articles })
})

export const getFeaturedArticles = asyncHandler(async (req: Request, res: Response) => {
  const articles = await Article.find({ isFeatured: true, status: 'published' }).limit(5)
  res.json({ success: true, data: articles })
})
