import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ApiError from '../utils/ApiError';
import Contact from '../Models/Contact';

export const createContact = asyncHandler(async (req: Request, res: Response) => {
  const { fullName, email, phone, subject, message } = req.body;
  if (!fullName || !email || !message) throw new ApiError('Name, email, and message are required', 400);
  const contact = await Contact.create({ fullName, email, phone, subject, message, status: 'new' });
  res.status(201).json({ success: true, message: 'Message sent successfully', data: contact });
});

export const getContacts = asyncHandler(async (req: Request, res: Response) => {
  const { page = 1, limit = 20, status } = req.query;
  const skip = (Number(page) - 1) * Number(limit);
  const filter = status ? { status } : {};
  const contacts = await Contact.find(filter).skip(skip).limit(Number(limit)).sort({ createdAt: -1 });
  const total = await Contact.countDocuments(filter);
  res.json({ success: true, data: contacts, pagination: { page, limit, total, pages: Math.ceil(total / Number(limit)) } });
});

export const markAsRead = asyncHandler(async (req: Request, res: Response) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) throw new ApiError('Message not found', 404);
  contact.status = 'read';
  await contact.save();
  res.json({ success: true, message: 'Marked as read', data: contact });
});

export const deleteContact = asyncHandler(async (req: Request, res: Response) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) throw new ApiError('Message not found', 404);
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Message deleted' });
});
