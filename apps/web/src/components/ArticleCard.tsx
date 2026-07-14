import { useTranslation } from 'react-i18next'
import type { Article } from '@/types/news'
import { imgUrl, formatDate } from '@/lib/api'

export function ArticleCard({
  slug,
  featuredImage,
  title,
  author,
  createdAt,
  shortDescription,
  category,
  views,
}: Article) {
  const { t } = useTranslation()

  return (
    <div className="grid grid-cols-[120px_1fr] sm:grid-cols-[160px_1fr] gap-4 p-4 rounded-xl border border-neutral-100 hover:border-brand/20 hover:shadow-sm transition-all items-start group bg-neutral-50/50">
      <a
        href={`/article/${slug}`}
        className="shrink-0 rounded-xl overflow-hidden block aspect-[4/3]"
      >
        <img
          src={imgUrl(featuredImage)}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        />
      </a>
      <div className="min-w-0">
        {category && (
          <span className="inline-block bg-brand/10 text-brand text-[10px] font-extrabold px-2.5 py-0.5 rounded mb-2 tracking-wide">
            {category.name}
          </span>
        )}
        <a
          href={`/article/${slug}`}
          className="text-[15px] font-bold text-neutral-900 leading-[1.55] block mb-2 hover:text-brand transition-colors line-clamp-2"
        >
          {title}
        </a>
        {shortDescription && (
          <p className="text-sm text-neutral-500 leading-relaxed line-clamp-2 mb-2 hidden sm:block">
            {shortDescription}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-400">
          {author && (
            <span className="flex items-center gap-1">
              <i className="fa fa-user-o text-brand/60" />
              {author.fullName}
            </span>
          )}
          <span className="flex items-center gap-1">
            <i className="fa fa-calendar-o text-brand/60" />
            {formatDate(createdAt)}
          </span>
          {views > 0 && (
            <span className="flex items-center gap-1">
              <i className="fa fa-eye text-brand/60" />
              {views.toLocaleString('ar-SA')}
            </span>
          )}
        </div>
        <a
          href={`/article/${slug}`}
          className="inline-flex items-center gap-1.5 text-brand text-xs font-bold mt-3 hover:gap-2.5 transition-all"
        >
          {t('common.readMore')}
          <i className="fa fa-arrow-left" />
        </a>
      </div>
    </div>
  )
}
