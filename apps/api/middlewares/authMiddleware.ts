import { Request, Response, NextFunction } from 'express'
import * as jwtUtils from '../utils/jwt'
import ApiError from '../utils/ApiError'
import User from '../Models/User'

export const protect = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const token: string | undefined = req.cookies?.access_token
    if (!token) throw new ApiError('Not authorized, token missing', 401)
    const decoded = jwtUtils.verifyToken(token) as { id: string }
    const user = await User.findById(decoded.id).select('-password')
    if (!user) throw new ApiError('User not found', 401)
    req.user = user
    next()
  } catch (err) {
    next(err)
  }
}
