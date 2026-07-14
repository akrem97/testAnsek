import { useState, useEffect } from 'react'
import type { Category } from '@/admin/types/news'
import { Button } from '@/admin/components/ui/button'
import { Input } from '@/admin/components/ui/input'
import { Label } from '@/admin/components/ui/label'
import { ImageDropZone } from '@/admin/components/ImageDropZone'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/admin/components/ui/dialog'

interface CategoryFormProps {
  open: boolean
  category: Category | null
  onSave: (formData: FormData) => void
  onClose: () => void
}

export function CategoryForm({ open, category, onSave, onClose }: CategoryFormProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [imagePreview, setImagePreview] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)

  useEffect(() => {
    if (open) {
      setName(category?.name ?? '')
      setDescription(category?.description ?? '')
      setImagePreview(category?.image ? `${import.meta.env.VITE_API_URL}/${category.image}` : '')
      setImageFile(null)
    }
  }, [open, category])

  function handleSave() {
    const fd = new FormData()
    fd.append('name', name)
    if (description) fd.append('description', description)
    if (imageFile) fd.append('image', imageFile)
    onSave(fd)
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{category ? 'تعديل التصنيف' : 'إضافة تصنيف جديد'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label>صورة التصنيف</Label>
            <ImageDropZone
              value={imagePreview}
              onChange={setImagePreview}
              onFileChange={setImageFile}
            />
          </div>
          <div className="space-y-1.5">
            <Label>اسم التصنيف</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: تكنولوجيا"
            />
          </div>
          <div className="space-y-1.5">
            <Label>الوصف (اختياري)</Label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="وصف مختصر للتصنيف"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            إلغاء
          </Button>
          <Button onClick={handleSave} disabled={!name}>
            حفظ
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
