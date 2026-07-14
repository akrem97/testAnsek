import mongoose, { Document, Schema } from 'mongoose';

export interface IContact {
  fullName: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  status: 'new' | 'read' | 'replied';
  createdAt: Date;
}

export interface IContactDocument extends IContact, Document {}

const contactSchema = new Schema<IContactDocument>({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  subject: { type: String },
  message: { type: String, required: true },
  status: { type: String, enum: ['new', 'read', 'replied'], default: 'new' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IContactDocument>('Contact', contactSchema);
