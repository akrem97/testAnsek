import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IArticle {
  title: string;
  slug: string;
  shortDescription?: string;
  fullDescription?: string;
  content?: string;
  category?: Types.ObjectId;
  subCategory?: Types.ObjectId;
  tags: string[];
  featuredImage?: string;
  galleryImages: string[];
  author?: Types.ObjectId;
  views: number;
  likes: number;
  isFeatured: boolean;
  status: 'draft' | 'published';
  metaTitle?: string;
  metaDescription?: string;
  keywords: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IArticleDocument extends IArticle, Document {}

const articleSchema = new Schema<IArticleDocument>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  shortDescription: { type: String },
  fullDescription: { type: String },
  content: { type: String },
  category: { type: Schema.Types.ObjectId, ref: 'Category' },
  subCategory: { type: Schema.Types.ObjectId, ref: 'Subcategory' },
  tags: [{ type: String }],
  featuredImage: { type: String },
  galleryImages: [{ type: String }],
  author: { type: Schema.Types.ObjectId, ref: 'User' },
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false },
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  metaTitle: { type: String },
  metaDescription: { type: String },
  keywords: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

articleSchema.pre('save', function (next) {
  this.updatedAt = new Date();
  next();
});

export default mongoose.model<IArticleDocument>('Article', articleSchema);
