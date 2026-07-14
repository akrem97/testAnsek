import { useCategories } from '@/hooks/useCategories'
import { useSubcategories } from '@/hooks/useSubcategories'
import type { Category } from '@/types/news'

interface ArticleFilterProps {
  activeCategory: string
  activeSubcategory: string
  activeTag: string | null
  onCategoryChange: (slug: string) => void
  onSubcategoryChange: (slug: string) => void
  onTagClear: () => void
}

export function ArticleFilter({
  activeCategory,
  activeSubcategory,
  activeTag,
  onCategoryChange,
  onSubcategoryChange,
  onTagClear,
}: ArticleFilterProps) {
  const { categories } = useCategories()
  const activeCat: Category | undefined = categories.find((c) => c.slug === activeCategory)
  const { subcategories } = useSubcategories(activeCat?._id)

  return (
    <div className="mb-5 space-y-3">
      {/* Category tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange('')}
          className={[
            'px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all',
            !activeCategory && !activeTag
              ? 'bg-brand text-black border-brand shadow-sm'
              : 'bg-white text-neutral-500 border-neutral-200 hover:border-brand hover:text-brand',
          ].join(' ')}
        >
          الكل
        </button>
        {categories.map((cat) => (
          <button
            key={cat._id}
            onClick={() => onCategoryChange(cat.slug)}
            className={[
              'px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all',
              activeCategory === cat.slug && !activeTag
                ? 'bg-brand text-black border-brand shadow-sm'
                : 'bg-white text-neutral-500 border-neutral-200 hover:border-brand hover:text-brand',
            ].join(' ')}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Subcategory row */}
      {activeCategory && subcategories.length > 0 && (
        <div className="flex flex-wrap gap-2 pr-3 border-r-2 border-brand/40">
          {subcategories.map((sub) => (
            <button
              key={sub._id}
              onClick={() => onSubcategoryChange(sub.slug)}
              className={[
                'px-3 py-1 rounded-full text-xs font-semibold border transition-all',
                activeSubcategory === sub.slug
                  ? 'bg-brand/80 text-black border-brand/80'
                  : 'bg-neutral-50 text-neutral-500 border-neutral-200 hover:border-brand hover:text-brand',
              ].join(' ')}
            >
              {sub.name}
            </button>
          ))}
        </div>
      )}

      {/* Active tag */}
      {activeTag && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-neutral-400">تصفية:</span>
          <span className="inline-flex items-center gap-1.5 bg-brand/10 text-brand text-xs font-bold px-3 py-1 rounded-full">
            #{activeTag}
            <button
              onClick={onTagClear}
              className="hover:text-brand/60 transition-colors leading-none"
            >
              <i className="fa fa-times" />
            </button>
          </span>
        </div>
      )}
    </div>
  )
}
