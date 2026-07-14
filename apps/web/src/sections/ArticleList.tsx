import { useTranslation } from 'react-i18next'
import { useArticles } from '@/hooks/useArticles'
import { ArticleCard } from '@/components/ArticleCard'
import { ArticleFilter } from '@/components/ArticleFilter'
import { Pagination } from '@/components/Pagination'
import { SectionHeading } from '@/components/ui/section-heading'
import { NewsSidebar } from '@/sections/NewsSidebar'

interface ArticleListProps {
  titleKey?: string
}

export function ArticleList({ titleKey = 'sections.news' }: ArticleListProps) {
  const { t } = useTranslation()
  const {
    articles,
    isLoading,
    activeCategory,
    activeSubcategory,
    activeTag,
    page,
    totalPages,
    handleCategoryChange,
    handleSubcategoryChange,
    handleTagClick,
    setPage,
  } = useArticles()

  return (
    <div className="w-full py-10 bg-[#f8f8f8]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-8 animate-box" data-animate-effect="fadeInLeft">
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6">
              <SectionHeading title={t(titleKey)} className="mb-4" />
              <ArticleFilter
                activeCategory={activeCategory}
                activeSubcategory={activeSubcategory}
                activeTag={activeTag}
                onCategoryChange={handleCategoryChange}
                onSubcategoryChange={handleSubcategoryChange}
                onTagClear={() => handleTagClick(activeTag!)}
              />
              {isLoading ? (
                <div className="space-y-5 py-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-4 animate-pulse">
                      <div className="w-40 h-28 bg-neutral-100 rounded-xl shrink-0" />
                      <div className="flex-1 space-y-3 py-1">
                        <div className="h-3 bg-neutral-100 rounded w-1/4" />
                        <div className="h-4 bg-neutral-100 rounded w-full" />
                        <div className="h-4 bg-neutral-100 rounded w-3/4" />
                        <div className="h-3 bg-neutral-100 rounded w-1/3" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : articles.length > 0 ? (
                <div className="flex flex-col gap-4 mt-2">
                  {articles.map((article) => (
                    <ArticleCard key={article._id} {...article} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-neutral-400 py-10 text-sm">
                  {t('sections.emptyArticles')}
                </p>
              )}
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </div>
          <NewsSidebar activeTag={activeTag} onTagClick={handleTagClick} />
        </div>
      </div>
    </div>
  )
}
