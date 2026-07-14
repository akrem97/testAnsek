import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ApiError from '../utils/ApiError';
import Subcategory from '../Models/Subcategory';
import slugify from '../utils/slugify';

export const createSubcategory = asyncHandler(async (req: Request, res: Response) => {
  const { category, name, description } = req.body;
  if (!category || !name) throw new ApiError('Category and name are required', 400);
  const slug = slugify(name);
  const subcat = await Subcategory.create({ category, name, slug, description });
  res.status(201).json({ success: true, message: 'Subcategory created', data: subcat });
});

export const getSubcategories = asyncHandler(async (req: Request, res: Response) => {
  const { category } = req.query;
  const filter = category ? { category } : {};
  const subcats = await Subcategory.find(filter).populate('category');
  res.json({ success: true, data: subcats });
});

export const getSubcategoryBySlug = asyncHandler(async (req: Request, res: Response) => {
  const subcat = await Subcategory.findOne({ slug: req.params.slug }).populate('category');
  if (!subcat) throw new ApiError('Subcategory not found', 404);
  res.json({ success: true, data: subcat });
});

export const updateSubcategory = asyncHandler(async (req: Request, res: Response) => {
  const subcat = await Subcategory.findById(req.params.id);
  if (!subcat) throw new ApiError('Subcategory not found', 404);
  const update: Record<string, unknown> = {};
  if (req.body.name) { update.name = req.body.name; update.slug = slugify(req.body.name); }
  if (req.body.description) update.description = req.body.description;
  if (req.body.category) update.category = req.body.category;
  const updated = await Subcategory.findByIdAndUpdate(req.params.id, update, { new: true });
  res.json({ success: true, message: 'Subcategory updated', data: updated });
});

export const deleteSubcategory = asyncHandler(async (req: Request, res: Response) => {
  const subcat = await Subcategory.findById(req.params.id);
  if (!subcat) throw new ApiError('Subcategory not found', 404);
  await Subcategory.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Subcategory deleted' });
});
