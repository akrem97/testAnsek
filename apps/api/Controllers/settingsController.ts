import { Request, Response } from 'express'
import asyncHandler from '../utils/asyncHandler'
import ApiError from '../utils/ApiError'
import Settings from '../Models/Settings'

const DEFAULT_SOCIAL_LINKS = [
  { platform: 'facebook', label: 'Facebook', icon: 'fa-facebook', url: 'https://facebook.com' },
  { platform: 'instagram', label: 'Instagram', icon: 'fa-instagram', url: 'https://instagram.com' },
  { platform: 'twitter', label: 'Twitter', icon: 'fa-twitter', url: 'https://twitter.com' },
  { platform: 'youtube', label: 'YouTube', icon: 'fa-youtube-play', url: 'https://youtube.com' },
]

export const getSettings = asyncHandler(async (req: Request, res: Response) => {
  let settings = await Settings.findOne()
  if (!settings) {
    settings = await Settings.create({ socialLinks: DEFAULT_SOCIAL_LINKS })
  }
  res.json({ success: true, data: settings })
})

export const updateSettings = asyncHandler(async (req: Request, res: Response) => {
  const { socialLinks } = req.body
  if (!Array.isArray(socialLinks)) throw new ApiError('socialLinks must be an array', 400)
  if (socialLinks.some((link) => !link.label || !link.url || !link.icon || !link.platform)) {
    throw new ApiError('Each social link must include platform, label, icon, and url', 400)
  }

  const settings = await Settings.findOneAndUpdate(
    {},
    { socialLinks },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  )

  res.json({ success: true, message: 'Settings updated successfully', data: settings })
})
