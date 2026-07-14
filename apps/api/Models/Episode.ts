import mongoose, { Document, Schema } from 'mongoose'

export interface IEpisode {
  title: string
  slug: string
  youtubeId: string
  description?: string
  episodeNumber?: number
  guestName?: string
  tags: string[]
  publishDate: Date
  isFeatured: boolean
  views: number
  createdAt: Date
}

export interface IEpisodeDocument extends IEpisode, Document {}

const episodeSchema = new Schema<IEpisodeDocument>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  youtubeId: { type: String, required: true },
  description: { type: String },
  episodeNumber: { type: Number },
  guestName: { type: String },
  tags: [{ type: String }],
  publishDate: { type: Date, default: Date.now },
  isFeatured: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
})

export default mongoose.model<IEpisodeDocument>('Episode', episodeSchema)
