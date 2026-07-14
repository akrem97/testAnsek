import { useState, useEffect } from 'react'
import type { Subcategory, Category } from '@/admin/types/news'
import { Button } from '@/admin/components/ui/button'
import { Input } from '@/admin/components/ui/input'
import { Label } from '@/admin/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/admin/components/ui/dialog'

interface SubcategoryFormProps {
  open: boolean
  subcategory: Subcategory | null
  categories: Category[]
  onSave: (body: { name: string; category: string; description?: string }) => void
  onClose: () => void
}

export function SubcategoryForm({
  open,
  subcategory,
  categories,
  onSave,
  onClose,
}: SubcategoryFormProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [categoryId, setCategoryId] = useState('')

  useEffect(() => {
    if (open) {
      setName(subcategory?.name ?? '')
      setDescription(subcategory?.description ?? '')
      setCategoryId(subcategory?.category?._id ?? categories[0]?._id ?? '')
    }
  }, [open, subcategory, categories])

  function handleSave() {
    onSave({ name, category: categoryId, description: description || undefined })
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{subcategory ? 'تعديل التصنيف الفرعي' : 'إضافة تصنيف فرعي'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label>التصنيف الرئيسي</Label>
            <select
              className="w-full border border-border bg-background text-foreground rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label>اسم التصنيف الفرعي</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: الذكاء الاصطناعي"
            />
          </div>
          <div className="space-y-1.5">
            <Label>الوصف (اختياري)</Label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="وصف مختصر"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            إلغاء
          </Button>
          <Button onClick={handleSave} disabled={!name || !categoryId}>
            حفظ
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
