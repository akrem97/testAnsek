import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ApiError from '../utils/ApiError';
import Category from '../Models/Category';
import slugify from '../utils/slugify';
import { deleteFile } from '../utils/fileHelper';

export const createCategory = asyncHandler(async (req: Request, res: Response) => {
  const { name, description } = req.body;
  if (!name) throw new ApiError('Name is required', 400);
  const slug = slugify(name);
  const image = req.file ? `uploads/news/${req.file.filename}` : undefined;
  const cat = await Category.create({ name, slug, description, image });
  res.status(201).json({ success: true, message: 'Category created', data: cat });
});

export const getCategories = asyncHandler(async (req: Request, res: Response) => {
  const cats = await Category.find();
  res.json({ success: true, data: cats });
});

export const getCategoryBySlug = asyncHandler(async (req: Request, res: Response) => {
  const cat = await Category.findOne({ slug: req.params.slug });
  if (!cat) throw new ApiError('Category not found', 404);
  res.json({ success: true, data: cat });
});

export const updateCategory = asyncHandler(async (req: Request, res: Response) => {
  const cat = await Category.findById(req.params.id);
  if (!cat) throw new ApiError('Category not found', 404);
  const update: Record<string, unknown> = {};
  if (req.body.name) { update.name = req.body.name; update.slug = slugify(req.body.name); }
  if (req.body.description) update.description = req.body.description;
  if (req.file) update.image = `uploads/news/${req.file.filename}`;
  const updated = await Category.findByIdAndUpdate(req.params.id, update, { new: true });
  res.json({ success: true, message: 'Category updated', data: updated });
});

export const deleteCategory = asyncHandler(async (req: Request, res: Response) => {
  const cat = await Category.findById(req.params.id);
  if (!cat) throw new ApiError('Category not found', 404);
  if (cat.image) deleteFile(cat.image);
  await Category.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Category deleted' });
});
