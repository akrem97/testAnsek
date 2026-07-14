import { useState, useEffect } from 'react'
import type { User, UserRole } from '@/admin/types/user'
import { Button } from '@/admin/components/ui/button'
import { Input } from '@/admin/components/ui/input'
import { Label } from '@/admin/components/ui/label'
import { Select } from '@/admin/components/ui/select'
import { ImageDropZone } from '@/admin/components/ImageDropZone'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/admin/components/ui/dialog'

interface UserFormProps {
  open: boolean
  user: User | null
  onSave: (formData: FormData) => void
  onClose: () => void
}

export function UserForm({ open, user, onSave, onClose }: UserFormProps) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<UserRole>('user')
  const [imagePreview, setImagePreview] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)

  useEffect(() => {
    if (open) {
      setFullName(user?.fullName ?? '')
      setEmail(user?.email ?? '')
      setPassword('')
      setRole(user?.role ?? 'user')
      setImagePreview(
        user?.profileImage ? `${import.meta.env.VITE_API_URL}/${user.profileImage}` : ''
      )
      setImageFile(null)
    }
  }, [open, user])

  function handleSave() {
    const fd = new FormData()
    fd.append('fullName', fullName)
    fd.append('email', email)
    fd.append('role', role)
    if (password) fd.append('password', password)
    if (imageFile) fd.append('profileImage', imageFile)
    onSave(fd)
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{user ? 'تعديل المستخدم' : 'إضافة مستخدم جديد'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label>الصورة الشخصية</Label>
            <ImageDropZone
              value={imagePreview}
              onChange={setImagePreview}
              onFileChange={setImageFile}
            />
          </div>
          <div className="space-y-1.5">
            <Label>الاسم الكامل</Label>
            <Input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="الاسم الكامل"
            />
          </div>
          <div className="space-y-1.5">
            <Label>البريد الإلكتروني</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              dir="ltr"
            />
          </div>
          <div className="space-y-1.5">
            <Label>{user ? 'كلمة المرور الجديدة (اختياري)' : 'كلمة المرور'}</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              dir="ltr"
            />
          </div>
          <div className="space-y-1.5">
            <Label>الصلاحية</Label>
            <Select value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
              <option value="user">مستخدم</option>
              <option value="admin">مدير</option>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            إلغاء
          </Button>
          <Button onClick={handleSave} disabled={!fullName || !email || (!user && !password)}>
            حفظ
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
