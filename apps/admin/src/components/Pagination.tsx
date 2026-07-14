import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  page: number
  total: number
  perPage: number
  onChange: (page: number) => void
}

export function Pagination({ page, total, perPage, onChange }: PaginationProps) {
  const totalPages = Math.ceil(total / perPage)
  if (totalPages <= 1) return null

  const pages: (number | '...')[] = []
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i)
    } else if (pages.at(-1) !== '...') {
      pages.push('...')
    }
  }

  return (
    <div className="flex items-center justify-center gap-1 px-4 py-3 border-t border-border">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-accent disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {pages.map((p, i) =>
        p === '...' ? (
          <span
            key={`dots-${i}`}
            className="w-8 h-8 flex items-center justify-center text-muted-foreground text-sm"
          >
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={[
              'w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors',
              p === page ? 'bg-brand text-black' : 'text-foreground hover:bg-accent',
            ].join(' ')}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-accent disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
    </div>
  )
}
