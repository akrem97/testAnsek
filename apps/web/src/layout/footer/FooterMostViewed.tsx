import { useTranslation } from 'react-i18next'
import { useTrendingArticles } from '@/hooks/useTrendingArticles'
import { imgUrl, formatDate } from '@/lib/api'

export function FooterMostViewed() {
  const { t } = useTranslation()
  const { articles } = useTrendingArticles(3)

  return (
    <div>
      <div className="text-white font-extrabold text-base pb-1.5 border-b-2 border-brand inline-block mb-3.5">
        {t('footer.mostViewed.title')}
      </div>
      <div className="space-y-4">
        {articles.map((post) => (
          <a
            key={post._id}
            href={`/article/${post.slug}`}
            className="flex gap-3 group no-underline"
          >
            <div className="shrink-0 w-16 h-12 rounded-lg overflow-hidden">
              <img
                src={imgUrl(post.featuredImage)}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="min-w-0">
              <p className="text-white/70 text-xs leading-snug line-clamp-2 group-hover:text-brand transition-colors mb-1">
                {post.title}
              </p>
              <span className="text-white/30 text-[10px] flex items-center gap-1">
                <i className="fa fa-calendar-o" /> {formatDate(post.createdAt)}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
