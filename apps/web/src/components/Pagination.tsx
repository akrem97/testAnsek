import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'

interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  const { t } = useTranslation()

  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="flex items-center justify-center gap-2 py-8">
      <Button
        variant="outline"
        size="sm"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="hover:bg-brand hover:text-black hover:border-brand"
      >
        <i className="fa fa-long-arrow-right ml-1" />
        {t('pagination.prev')}
      </Button>
      {pages.map((p) => (
        <Button
          key={p}
          variant={p === page ? 'default' : 'outline'}
          size="sm"
          onClick={() => onPageChange(p)}
          className={
            p === page
              ? 'bg-brand text-black border-brand'
              : 'hover:bg-brand hover:text-black hover:border-brand'
          }
        >
          {p}
        </Button>
      ))}
      <Button
        variant="outline"
        size="sm"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className="hover:bg-brand hover:text-black hover:border-brand"
      >
        {t('pagination.next')}
        <i className="fa fa-long-arrow-left mr-1" />
      </Button>
    </div>
  )
}
