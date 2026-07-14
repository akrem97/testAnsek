import { useRef, useState } from 'react'
import { CloudUpload, Pencil, Trash2 } from 'lucide-react'

interface ImageDropZoneProps {
  value: string
  onChange: (url: string) => void
  onFileChange?: (file: File | null) => void
  className?: string
}

export function ImageDropZone({
  value,
  onChange,
  onFileChange,
  className = '',
}: ImageDropZoneProps) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFile(file: File) {
    if (!file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    onChange(url)
    onFileChange?.(file)
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <div className={className}>
      {value ? (
        <div className="relative group rounded-xl overflow-hidden border border-border h-36">
          <img src={value} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="bg-card text-foreground text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-accent transition-colors flex items-center gap-1"
            >
              <Pencil className="w-3 h-3" />
              تغيير
            </button>
            <button
              type="button"
              onClick={() => {
                onChange('')
                onFileChange?.(null)
              }}
              className="bg-card text-destructive text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-accent transition-colors flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" />
              حذف
            </button>
          </div>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={[
            'h-36 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors',
            dragging
              ? 'border-brand bg-brand/5'
              : 'border-border hover:border-brand hover:bg-accent',
          ].join(' ')}
        >
          <CloudUpload className="w-8 h-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            اسحب الصورة هنا أو <span className="text-brand font-semibold">اختر ملفًا</span>
          </p>
          <p className="text-xs text-muted-foreground">PNG, JPG, WEBP</p>
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) handleFile(f)
        }}
      />
    </div>
  )
}
