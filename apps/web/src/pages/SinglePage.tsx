import { NewsSidebar } from '@/sections/NewsSidebar'
import { useArticle } from '@/hooks/useArticle'
import { imgUrl, formatDate } from '@/lib/api'

function getSlugFromPath(): string {
  const parts = window.location.pathname.split('/')
  return parts[parts.length - 1] ?? ''
}

export function SinglePage() {
  const slug = getSlugFromPath()
  const { article, isLoading, notFound } = useArticle(slug)

  if (isLoading) {
    return <div className="w-full py-20 text-center text-neutral-400">جارٍ التحميل...</div>
  }

  if (notFound || !article) {
    return <div className="w-full py-20 text-center text-neutral-400">المقال غير موجود.</div>
  }

  const paragraphs = article.content?.split('\n\n') ?? []

  return (
    <>
      <div
        className="relative w-full h-[260px] sm:h-[380px] md:h-[520px] bg-cover bg-center"
        style={{ backgroundImage: `url(${imgUrl(article.featuredImage)})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        <div className="absolute bottom-0 w-full px-4 sm:px-6 py-6 sm:py-10 max-w-4xl mx-auto left-0 right-0">
          <div className="flex items-center gap-3 mb-3">
            {article.category && (
              <span className="bg-brand text-white text-xs font-bold px-3 py-1 rounded-full">
                {article.category.name}
              </span>
            )}
            <span className="text-white/60 text-xs sm:text-sm flex items-center gap-1.5">
              <i className="fa fa-calendar-o" /> {formatDate(article.createdAt)}
            </span>
          </div>
          <h1 className="text-white font-bold text-xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight mb-3">
            {article.title}
          </h1>
          {article.author && (
            <span className="text-white/75 text-xs sm:text-sm">{article.author.fullName}</span>
          )}
        </div>
      </div>

      <div className="w-full bg-[#f8f8f8] py-6 md:py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-12 gap-6 md:gap-8">
            <div className="col-span-12 md:col-span-8">
              <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-4 sm:p-6 md:p-8">
                {article.shortDescription && (
                  <p className="text-neutral-500 text-sm sm:text-base leading-loose mb-5 border-r-4 border-brand pr-4 bg-brand/5 rounded-lg p-4">
                    {article.shortDescription}
                  </p>
                )}
                {paragraphs.map((para, i) => (
                  <p key={i} className="text-neutral-700 leading-loose text-sm sm:text-[15px] mb-5">
                    {para}
                  </p>
                ))}
                {article.tags && article.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-neutral-100">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="hidden md:block md:col-span-4">
              <NewsSidebar />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
