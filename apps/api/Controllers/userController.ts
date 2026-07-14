import { Request, Response } from 'express'
import asyncHandler from '../utils/asyncHandler'
import ApiError from '../utils/ApiError'
import User from '../Models/User'
import { deleteFile } from '../utils/fileHelper'

export const getUsers = asyncHandler(async (req: Request, res: Response) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 })
  res.json({ success: true, data: users })
})

export const getUserById = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id).select('-password')
  if (!user) throw new ApiError('User not found', 404)
  res.json({ success: true, data: user })
})

export const createUser = asyncHandler(async (req: Request, res: Response) => {
  const { fullName, email, password, role } = req.body
  if (!fullName || !email || !password)
    throw new ApiError('fullName, email and password are required', 400)
  const exists = await User.findOne({ email })
  if (exists) throw new ApiError('Email already exists', 400)
  const profileImage = req.file ? `uploads/users/${req.file.filename}` : undefined
  const user = await User.create({ fullName, email, password, role: role || 'user', profileImage })
  const userObj = user.toObject() as Record<string, unknown>
  delete userObj.password
  res.status(201).json({ success: true, message: 'User created', data: userObj })
})

export const updateUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id)
  if (!user) throw new ApiError('User not found', 404)
  const update: Record<string, unknown> = {}
  if (req.body.fullName) update.fullName = req.body.fullName
  if (req.body.email) update.email = req.body.email
  if (req.body.role) update.role = req.body.role
  if (req.file) {
    if (user.profileImage) deleteFile(user.profileImage)
    update.profileImage = `uploads/users/${req.file.filename}`
  }
  const updated = await User.findByIdAndUpdate(req.params.id, update, { new: true }).select(
    '-password'
  )
  res.json({ success: true, message: 'User updated', data: updated })
})

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id)
  if (!user) throw new ApiError('User not found', 404)
  if (user._id.toString() === req.user!.id)
    throw new ApiError('Cannot delete your own account', 400)
  if (user.profileImage) deleteFile(user.profileImage)
  await User.findByIdAndDelete(req.params.id)
  res.json({ success: true, message: 'User deleted' })
})
