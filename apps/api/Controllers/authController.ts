import { Request, Response } from 'express'
import asyncHandler from '../utils/asyncHandler'
import ApiError from '../utils/ApiError'
import User from '../Models/User'
import * as jwtUtils from '../utils/jwt'

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { fullName, email, password } = req.body
  const existingUser = await User.findOne({ email })
  if (existingUser) throw new ApiError('Email already exists', 400)
  const user = await User.create({ fullName, email, password, role: 'user' })
  const accessToken = jwtUtils.signAccessToken({ id: user._id })
  const refreshToken = jwtUtils.signRefreshToken({ id: user._id })
  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user: { id: user._id, fullName: user.fullName, email: user.email },
      accessToken,
      refreshToken,
    },
  })
})

const cookieOptions = {
  httpOnly: true,
  secure: true, // required for SameSite=None; Chrome allows this on localhost over HTTP
  sameSite: 'none' as const,
  path: '/',
}

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })
  if (!user || !(await user.comparePassword(password)))
    throw new ApiError('Invalid email or password', 400)
  const accessToken = jwtUtils.signAccessToken({ id: user._id })
  const refreshToken = jwtUtils.signRefreshToken({ id: user._id })

  res.cookie('access_token', accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 })
  res.cookie('refresh_token', refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 })

  res.json({
    success: true,
    message: 'Login successful',
    data: { user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role } },
  })
})

export const logout = asyncHandler(async (req: Request, res: Response) => {
  res.clearCookie('access_token', cookieOptions)
  res.clearCookie('refresh_token', cookieOptions)
  res.json({ success: true, message: 'Logged out' })
})

export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.user!.id).select('-password')
  res.json({ success: true, data: user })
})
