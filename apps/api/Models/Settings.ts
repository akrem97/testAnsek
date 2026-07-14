import mongoose, { Document, Schema } from 'mongoose'

export interface ISocialLink {
  platform: string
  label: string
  icon: string
  url: string
}

export interface ISettingsDocument extends Document {
  socialLinks: ISocialLink[]
}

const SocialLinkSchema = new Schema<ISocialLink>({
  platform: { type: String, required: true },
  label: { type: String, required: true },
  icon: { type: String, required: true },
  url: { type: String, required: true },
})

const settingsSchema = new Schema<ISettingsDocument>(
  {
    socialLinks: { type: [SocialLinkSchema], default: [] },
  },
  { timestamps: true }
)

export default mongoose.model<ISettingsDocument>('Settings', settingsSchema)
