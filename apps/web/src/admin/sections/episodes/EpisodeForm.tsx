import { useState, useEffect } from 'react'
import type { Episode } from '@/admin/types/episode'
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

interface EpisodeFormProps {
  open: boolean
  episode: Episode | null
  onSave: (data: Record<string, string>) => void
  onClose: () => void
}

export function EpisodeForm({ open, episode, onSave, onClose }: EpisodeFormProps) {
  const [title, setTitle] = useState('')
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [description, setDescription] = useState('')
  const [guestName, setGuestName] = useState('')
  const [episodeNumber, setEpisodeNumber] = useState('')
  const [tags, setTags] = useState('')
  const [isFeatured, setIsFeatured] = useState(false)

  useEffect(() => {
    if (open) {
      setTitle(episode?.title ?? '')
      setYoutubeUrl(episode ? `https://www.youtube.com/watch?v=${episode.youtubeId}` : '')
      setDescription(episode?.description ?? '')
      setGuestName(episode?.guestName ?? '')
      setEpisodeNumber(episode?.episodeNumber?.toString() ?? '')
      setTags(episode?.tags.join(', ') ?? '')
      setIsFeatured(episode?.isFeatured ?? false)
    }
  }, [open, episode])

  function handleSave() {
    if (!title.trim() || !youtubeUrl.trim()) return
    const data: Record<string, string> = {
      title: title.trim(),
      youtubeUrl: youtubeUrl.trim(),
      isFeatured: String(isFeatured),
    }
    if (description) data.description = description
    if (guestName) data.guestName = guestName
    if (episodeNumber) data.episodeNumber = episodeNumber
    if (tags) data.tags = tags
    onSave(data)
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{episode ? 'تعديل الحلقة' : 'إضافة حلقة جديدة'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label>عنوان الحلقة *</Label>
            <Input
              placeholder="عنوان الحلقة..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label>رابط يوتيوب *</Label>
            <Input
              dir="ltr"
              placeholder="https://www.youtube.com/watch?v=..."
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              يمكن لصق رابط الفيديو كاملاً أو معرّف الفيديو فقط
            </p>
          </div>

          {youtubeUrl &&
            (() => {
              const match = youtubeUrl.match(
                /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/
              )
              const id = match ? match[1] : youtubeUrl.trim()
              return id.length === 11 ? (
                <div className="rounded-lg overflow-hidden aspect-video bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${id}?rel=0`}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              ) : null
            })()}

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>اسم الضيف</Label>
              <Input
                placeholder="اسم الضيف..."
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>رقم الحلقة</Label>
              <Input
                type="number"
                placeholder="1"
                value={episodeNumber}
                onChange={(e) => setEpisodeNumber(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>الوصف</Label>
            <textarea
              className="w-full min-h-[80px] rounded-md border border-input bg-background px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="وصف الحلقة..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label>الوسوم (مفصولة بفاصلة)</Label>
            <Input
              placeholder="سياسة, اقتصاد, ..."
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              className="w-4 h-4 accent-brand"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
            />
            <span className="text-sm font-medium">حلقة مميزة</span>
          </label>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            إلغاء
          </Button>
          <Button onClick={handleSave} disabled={!title.trim() || !youtubeUrl.trim()}>
            {episode ? 'حفظ التعديلات' : 'إضافة الحلقة'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
