import mongoose, { Document, Schema, Types } from 'mongoose';

export interface ISubcategory {
  category: Types.ObjectId;
  name: string;
  slug: string;
  description?: string;
  createdAt: Date;
}

export interface ISubcategoryDocument extends ISubcategory, Document {}

const subcategorySchema = new Schema<ISubcategoryDocument>({
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  name: { type: String, required: true },
  slug: { type: String, required: true },
  description: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<ISubcategoryDocument>('Subcategory', subcategorySchema);
