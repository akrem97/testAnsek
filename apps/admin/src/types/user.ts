export type UserRole = 'user' | 'admin'

export type User = {
  _id: string
  fullName: string
  email: string
  role: UserRole
  profileImage?: string
  createdAt: string
}
