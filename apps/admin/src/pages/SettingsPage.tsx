import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function SettingsPage() {
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (current !== 'admin123') {
      setError('كلمة المرور الحالية غير صحيحة')
      return
    }
    if (next.length < 6) {
      setError('كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل')
      return
    }
    if (next !== confirm) {
      setError('كلمتا المرور غير متطابقتين')
      return
    }
    setError('')
    setCurrent('')
    setNext('')
    setConfirm('')
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-card rounded-xl border border-border shadow-sm">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="font-bold text-foreground text-sm">تغيير كلمة المرور</h2>
        </div>
        <form onSubmit={handleSave} className="px-6 py-5 space-y-4">
          <div className="space-y-1.5">
            <Label>كلمة المرور الحالية</Label>
            <Input
              type="password"
              value={current}
              onChange={(e) => {
                setCurrent(e.target.value)
                setError('')
              }}
              placeholder="••••••••"
              dir="ltr"
            />
          </div>
          <div className="space-y-1.5">
            <Label>كلمة المرور الجديدة</Label>
            <Input
              type="password"
              value={next}
              onChange={(e) => {
                setNext(e.target.value)
                setError('')
              }}
              placeholder="••••••••"
              dir="ltr"
            />
          </div>
          <div className="space-y-1.5">
            <Label>تأكيد كلمة المرور</Label>
            <Input
              type="password"
              value={confirm}
              onChange={(e) => {
                setConfirm(e.target.value)
                setError('')
              }}
              placeholder="••••••••"
              dir="ltr"
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <div className="flex items-center gap-3 pt-1">
            <Button type="submit" disabled={!current || !next || !confirm}>
              تحديث كلمة المرور
            </Button>
            {saved && (
              <span className="text-sm text-green-600 font-medium flex items-center gap-1">
                <Check className="w-4 h-4" />
                تم التحديث
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
