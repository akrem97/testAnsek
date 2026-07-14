import { useState, useEffect } from 'react'
import type { Article, ArticleStatus } from '@/admin/types/news'
import { useCategories } from '@/admin/hooks/useCategories'
import { useSubcategories } from '@/admin/hooks/useSubcategories'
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

interface ArticleFormProps {
  open: boolean
  article: Article | null
  onSave: (formData: FormData) => void
  onClose: () => void
}

export function ArticleForm({ open, article, onSave, onClose }: ArticleFormProps) {
  const { data: categories = [] } = useCategories()
  const { data: allSubcategories = [] } = useSubcategories()

  const [title, setTitle] = useState('')
  const [shortDescription, setShortDescription] = useState('')
  const [content, setContent] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [subCategoryId, setSubCategoryId] = useState('')
  const [tags, setTags] = useState('')
  const [status, setStatus] = useState<ArticleStatus>('draft')
  const [imagePreview, setImagePreview] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)

  useEffect(() => {
    if (open) {
      setTitle(article?.title ?? '')
      setShortDescription(article?.shortDescription ?? '')
      setContent(article?.content ?? '')
      setCategoryId(article?.category?._id ?? '')
      setSubCategoryId(article?.subCategory?._id ?? '')
      setTags(article?.tags.join('، ') ?? '')
      setStatus(article?.status ?? 'draft')
      setImagePreview(
        article?.featuredImage ? `${import.meta.env.VITE_API_URL}/${article.featuredImage}` : ''
      )
      setImageFile(null)
    }
  }, [open, article])

  function handleSave() {
    const fd = new FormData()
    fd.append('title', title)
    fd.append('content', content)
    fd.append('status', status)
    if (shortDescription) fd.append('shortDescription', shortDescription)
    if (categoryId) fd.append('category', categoryId)
    if (subCategoryId) fd.append('subCategory', subCategoryId)
    if (tags)
      fd.append(
        'tags',
        tags
          .split(/[،,]/)
          .map((t) => t.trim())
          .filter(Boolean)
          .join(',')
      )
    if (imageFile) fd.append('featuredImage', imageFile)
    onSave(fd)
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{article ? 'تعديل المقال' : 'إضافة مقال جديد'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label>صورة المقال</Label>
            <ImageDropZone
              value={imagePreview}
              onChange={setImagePreview}
              onFileChange={setImageFile}
            />
          </div>
          <div className="space-y-1.5">
            <Label>العنوان</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="عنوان المقال"
            />
          </div>
          <div className="space-y-1.5">
            <Label>الوصف المختصر</Label>
            <Input
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="وصف مختصر للمقال"
            />
          </div>
          <div className="space-y-1.5">
            <Label>المحتوى</Label>
            <Input
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="محتوى المقال"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>التصنيف</Label>
              <Select
                value={categoryId}
                onChange={(e) => {
                  setCategoryId(e.target.value)
                  setSubCategoryId('')
                }}
              >
                <option value="">اختر تصنيفًا</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>التصنيف الفرعي</Label>
              <Select
                value={subCategoryId}
                onChange={(e) => setSubCategoryId(e.target.value)}
                disabled={!categoryId}
              >
                <option value="">اختر تصنيفًا فرعيًا</option>
                {allSubcategories
                  .filter((s) => s.category?._id === categoryId)
                  .map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>الحالة</Label>
            <Select value={status} onChange={(e) => setStatus(e.target.value as ArticleStatus)}>
              <option value="published">منشور</option>
              <option value="draft">مسودة</option>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>الوسوم (مفصولة بفاصلة)</Label>
            <Input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="تكنولوجيا، علوم، بيئة"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            إلغاء
          </Button>
          <Button onClick={handleSave} disabled={!title || !content}>
            حفظ
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
