import { useEffect, useMemo, useState } from 'react'
import { Check, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/admin/components/ui/button'
import { Input } from '@/admin/components/ui/input'
import { Label } from '@/admin/components/ui/label'
import { useSettings, useUpdateSettings, type SocialLink } from '@/admin/hooks/useSettings'

const DEFAULT_LINKS: SocialLink[] = [
  { platform: 'facebook', label: 'Facebook', icon: 'fa-facebook', url: 'https://facebook.com' },
  { platform: 'instagram', label: 'Instagram', icon: 'fa-instagram', url: 'https://instagram.com' },
  { platform: 'twitter', label: 'Twitter', icon: 'fa-twitter', url: 'https://twitter.com' },
  { platform: 'youtube', label: 'YouTube', icon: 'fa-youtube-play', url: 'https://youtube.com' },
]

export function SettingsPage() {
  const { data, isLoading, isError } = useSettings()
  const updateSettings = useUpdateSettings()
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(DEFAULT_LINKS)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (data?.socialLinks) {
      setSocialLinks(data.socialLinks)
    }
  }, [data])

  const canSave = useMemo(
    () => socialLinks.every((link) => link.label.trim() && link.url.trim()),
    [socialLinks]
  )

  const handleChange = (index: number, field: keyof SocialLink, value: string) => {
    setSocialLinks((links) =>
      links.map((link, i) => (i === index ? { ...link, [field]: value } : link))
    )
  }

  const handleAdd = () => {
    setSocialLinks((links) => [...links, { platform: '', label: '', icon: 'fa-link', url: '' }])
  }

  const handleRemove = (index: number) => {
    setSocialLinks((links) => links.filter((_, i) => i !== index))
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSave) {
      setError('يجب ملء اسم الموقع ورابطه لكل رابط اجتماعي.')
      return
    }
    setError('')
    await updateSettings.mutateAsync({ socialLinks })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  if (isLoading) return <div className="p-8 text-muted-foreground">جاري التحميل...</div>
  if (isError)
    return <div className="p-8 text-red-400">فشل تحميل إعدادات الموقع. حاول إعادة تحميل الصفحة.</div>

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-card rounded-xl border border-border shadow-sm">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="font-bold text-foreground text-sm">روابط التواصل الاجتماعي</h2>
          <p className="text-sm text-muted-foreground mt-1">
            يمكنك تعديل روابط الشبكات الاجتماعية التي تظهر في رأس الموقع وتذييله.
          </p>
        </div>

        <form onSubmit={handleSave} className="px-6 py-5 space-y-4">
          {socialLinks.map((link, index) => (
            <div key={index} className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_1fr_1fr_auto] items-end">
              <div className="space-y-1.5">
                <Label>المنصة</Label>
                <Input
                  value={link.platform}
                  onChange={(e) => handleChange(index, 'platform', e.target.value)}
                  placeholder="facebook"
                  dir="ltr"
                />
              </div>
              <div className="space-y-1.5">
                <Label>الاسم</Label>
                <Input
                  value={link.label}
                  onChange={(e) => handleChange(index, 'label', e.target.value)}
                  placeholder="Facebook"
                />
              </div>
              <div className="space-y-1.5">
                <Label>الرابط</Label>
                <Input
                  value={link.url}
                  onChange={(e) => handleChange(index, 'url', e.target.value)}
                  placeholder="https://facebook.com/yourpage"
                  dir="ltr"
                />
              </div>
              <div className="space-y-1.5">
                <Label>أيقونة</Label>
                <div className="flex gap-2 items-center">
                  <Input
                    value={link.icon}
                    onChange={(e) => handleChange(index, 'icon', e.target.value)}
                    placeholder="fa-facebook"
                    dir="ltr"
                  />
                  <Button variant="ghost" type="button" onClick={() => handleRemove(index)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <Button type="button" variant="secondary" onClick={handleAdd} className="inline-flex items-center gap-2">
              <Plus className="w-4 h-4" /> إضافة رابط جديد
            </Button>
            <div className="flex items-center gap-3">
              <Button type="submit" disabled={!canSave || updateSettings.isPending}>
                حفظ التعديلات
              </Button>
              {saved && (
                <span className="text-sm text-green-600 font-medium flex items-center gap-1">
                  <Check className="w-4 h-4" /> تم الحفظ
                </span>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
