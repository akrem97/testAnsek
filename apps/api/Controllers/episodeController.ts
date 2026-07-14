import { Request, Response } from 'express'
import asyncHandler from '../utils/asyncHandler'
import ApiError from '../utils/ApiError'
import Episode from '../Models/Episode'
import slugify from '../utils/slugify'

function extractYoutubeId(input: string): string {
  const match = input.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/
  )
  return match ? match[1] : input.trim()
}

export const createEpisode = asyncHandler(async (req: Request, res: Response) => {
  const { title, description, episodeNumber, guestName, tags, isFeatured, youtubeUrl } = req.body
  if (!title) throw new ApiError('Title is required', 400)
  if (!youtubeUrl) throw new ApiError('YouTube URL is required', 400)
  const youtubeId = extractYoutubeId(youtubeUrl)
  const slug = slugify(title)
  const episode = await Episode.create({
    title,
    slug,
    youtubeId,
    description,
    episodeNumber,
    guestName,
    tags: tags
      ? tags
          .split(',')
          .map((t: string) => t.trim())
          .filter(Boolean)
      : [],
    isFeatured: isFeatured === 'true' || isFeatured === true,
  })
  res.status(201).json({ success: true, message: 'Episode created', data: episode })
})

export const getEpisodes = asyncHandler(async (req: Request, res: Response) => {
  const { page = 1, limit = 10, search } = req.query
  const skip = (Number(page) - 1) * Number(limit)
  const filter = search ? { title: { $regex: search, $options: 'i' } } : {}
  const [episodes, total] = await Promise.all([
    Episode.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Episode.countDocuments(filter),
  ])
  res.json({
    success: true,
    data: episodes,
    pagination: { page, limit, total, pages: Math.ceil(total / Number(limit)) },
  })
})

export const getEpisodeBySlug = asyncHandler(async (req: Request, res: Response) => {
  const episode = await Episode.findOne({ slug: req.params.slug })
  if (!episode) throw new ApiError('Episode not found', 404)
  episode.views = (episode.views || 0) + 1
  await episode.save()
  res.json({ success: true, data: episode })
})

export const updateEpisode = asyncHandler(async (req: Request, res: Response) => {
  const episode = await Episode.findById(req.params.id)
  if (!episode) throw new ApiError('Episode not found', 404)
  const update: Record<string, unknown> = { ...req.body }
  if (req.body.title) update.slug = slugify(req.body.title)
  if (req.body.youtubeUrl) {
    update.youtubeId = extractYoutubeId(req.body.youtubeUrl)
    delete update.youtubeUrl
  }
  if (typeof update.tags === 'string') {
    update.tags = (update.tags as string)
      .split(',')
      .map((t: string) => t.trim())
      .filter(Boolean)
  }
  const updated = await Episode.findByIdAndUpdate(req.params.id, update, { new: true })
  res.json({ success: true, message: 'Episode updated', data: updated })
})

export const deleteEpisode = asyncHandler(async (req: Request, res: Response) => {
  const episode = await Episode.findById(req.params.id)
  if (!episode) throw new ApiError('Episode not found', 404)
  await Episode.findByIdAndDelete(req.params.id)
  res.json({ success: true, message: 'Episode deleted' })
})

export const getFeaturedEpisodes = asyncHandler(async (req: Request, res: Response) => {
  const episodes = await Episode.find({ isFeatured: true }).sort({ createdAt: -1 }).limit(5)
  res.json({ success: true, data: episodes })
})

export const getLatestEpisodes = asyncHandler(async (req: Request, res: Response) => {
  const episodes = await Episode.find().sort({ createdAt: -1 }).limit(10)
  res.json({ success: true, data: episodes })
})
