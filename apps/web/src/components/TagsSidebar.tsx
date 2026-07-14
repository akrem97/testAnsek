import { useTranslation } from 'react-i18next'
import { useCategories } from '@/hooks/useCategories'
import { SectionHeading } from '@/components/ui/section-heading'

interface TagsSidebarProps {
  activeTag?: string | null
  onTagClick?: (tag: string) => void
}

export function TagsSidebar({ activeTag, onTagClick }: TagsSidebarProps) {
  const { t } = useTranslation()
  const { categories } = useCategories()

  return (
    <>
      <SectionHeading title={t('sections.tags')} className="mb-4" />
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat._id}
            onClick={() => onTagClick?.(cat.name)}
            className={[
              'px-3 py-1.5 rounded-full text-xs font-bold border transition-all',
              activeTag === cat.name
                ? 'bg-brand text-black border-brand'
                : 'bg-neutral-50 text-neutral-600 border-neutral-200 hover:border-brand hover:text-brand hover:bg-white',
            ].join(' ')}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </>
  )
}
