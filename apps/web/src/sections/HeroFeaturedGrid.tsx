import { useFeaturedArticles } from '@/hooks/useFeaturedArticles'
import { imgUrl, formatDate } from '@/lib/api'

export function HeroFeaturedGrid() {
  const { articles, isLoading } = useFeaturedArticles()
  const [main, ...rest] = articles

  if (isLoading) {
    return <div className="w-full h-[520px] bg-neutral-100 animate-pulse" />
  }

  if (!main) return null

  return (
    <div className="w-full mb-1">
      <div className="flex flex-col md:grid md:grid-cols-[1.4fr_1fr] gap-2">
        {/* Main featured */}
        <a
          href={`/article/${main.slug}`}
          className="relative overflow-hidden h-72 sm:h-96 md:h-[520px] block group no-underline"
        >
          <img
            src={imgUrl(main.featuredImage)}
            alt={main.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-6">
            {main.category && (
              <span className="inline-block bg-brand text-black text-[11px] font-extrabold px-3 py-1 rounded mb-3 w-fit tracking-wide">
                {main.category.name}
              </span>
            )}
            <h2 className="text-white font-extrabold text-xl sm:text-2xl md:text-3xl leading-snug mb-2 group-hover:text-white/90 transition-colors">
              {main.title}
            </h2>
            {main.shortDescription && (
              <p className="text-white/65 text-sm leading-relaxed line-clamp-2 mb-3 hidden sm:block">
                {main.shortDescription}
              </p>
            )}
            <div className="flex items-center gap-3 text-white/60 text-xs">
              {main.author && (
                <span className="flex items-center gap-1">
                  <i className="fa fa-user-o" /> {main.author.fullName}
                </span>
              )}
              <span className="flex items-center gap-1">
                <i className="fa fa-clock-o" /> {formatDate(main.createdAt)}
              </span>
            </div>
          </div>
        </a>

        {/* Secondary grid */}
        <div className="grid grid-cols-2 grid-rows-2 gap-2">
          {rest.slice(0, 4).map((item) => (
            <a
              key={item._id}
              href={`/article/${item.slug}`}
              className="relative overflow-hidden group block no-underline h-[130px] sm:h-[180px] md:h-auto"
            >
              <img
                src={imgUrl(item.featuredImage)}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-3">
                {item.category && (
                  <span className="inline-block bg-brand/90 text-black text-[9px] font-bold px-2 py-0.5 rounded mb-1.5 w-fit">
                    {item.category.name}
                  </span>
                )}
                <h3 className="text-white font-bold text-xs sm:text-sm leading-snug line-clamp-2 group-hover:text-white/90 transition-colors">
                  {item.title}
                </h3>
                <span className="text-white/50 text-[10px] mt-1 flex items-center gap-1">
                  <i className="fa fa-clock-o" /> {formatDate(item.createdAt)}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
