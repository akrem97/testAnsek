import { useTranslation } from 'react-i18next'
import { useTrendingArticles } from '@/hooks/useTrendingArticles'
import { SectionHeading } from '@/components/ui/section-heading'
import { imgUrl, formatDate } from '@/lib/api'

export function MostPopular() {
  const { t } = useTranslation()
  const { articles, isLoading } = useTrendingArticles(5)

  return (
    <>
      <SectionHeading title={t('sections.popular')} className="mb-4" />
      <div className="space-y-3">
        {isLoading
          ? [1, 2, 3].map((i) => (
              <div key={i} className="flex gap-3 animate-pulse">
                <div className="w-20 h-14 bg-neutral-100 rounded-lg shrink-0" />
                <div className="flex-1 space-y-2 py-1">
                  <div className="h-3 bg-neutral-100 rounded w-full" />
                  <div className="h-3 bg-neutral-100 rounded w-2/3" />
                </div>
              </div>
            ))
          : articles.map((post, i) => (
              <a
                key={post._id}
                href={`/article/${post.slug}`}
                className="flex gap-3 group no-underline items-start"
              >
                <div className="shrink-0 w-20 h-14 rounded-lg overflow-hidden relative">
                  <img
                    src={imgUrl(post.featuredImage)}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-1 right-1 w-4 h-4 bg-brand text-black text-[9px] font-extrabold rounded flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-semibold text-neutral-800 group-hover:text-brand transition-colors line-clamp-2 leading-snug block">
                    {post.title}
                  </span>
                  <span className="text-[11px] text-neutral-400 mt-1 flex items-center gap-1">
                    <i className="fa fa-clock-o" /> {formatDate(post.createdAt)}
                  </span>
                </div>
              </a>
            ))}
      </div>
    </>
  )
}
