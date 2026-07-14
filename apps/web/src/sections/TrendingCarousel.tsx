import { useTranslation } from 'react-i18next'
import { useTrendingArticles } from '@/hooks/useTrendingArticles'
import { Carousel, CarouselItem } from '@/components/ui/carousel'
import { SectionHeading } from '@/components/ui/section-heading'
import { imgUrl, formatDate } from '@/lib/api'

interface TrendingCarouselProps {
  carouselId?: string
}

export function TrendingCarousel({ carouselId = 'slider1' }: TrendingCarouselProps) {
  const { t } = useTranslation()
  const { articles } = useTrendingArticles(10)

  return (
    <div className="w-full pt-4 pb-5 bg-white border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 animate-box" data-animate-effect="fadeIn">
        <SectionHeading title={t('sections.trending')} />
        <Carousel id={carouselId} withJs={carouselId === 'slider1'}>
          {articles.map((article) => (
            <CarouselItem key={article._id}>
              <a href={`/article/${article.slug}`} className="block group no-underline p-1">
                <div className="relative overflow-hidden rounded-xl cursor-pointer shadow-md">
                  <div className="h-48 sm:h-60 md:h-72 overflow-hidden">
                    <img
                      src={imgUrl(article.featuredImage)}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent rounded-xl" />
                  <div className="absolute bottom-0 w-full p-4">
                    {article.category && (
                      <span className="inline-block bg-brand text-black text-[10px] font-extrabold px-2.5 py-0.5 rounded mb-2">
                        {article.category.name}
                      </span>
                    )}
                    <h3 className="text-white text-sm font-bold line-clamp-2 leading-snug">
                      {article.title}
                    </h3>
                    <div className="text-white/55 text-[11px] mt-1.5 flex items-center gap-1">
                      <i className="fa fa-clock-o" /> {formatDate(article.createdAt)}
                    </div>
                  </div>
                </div>
              </a>
            </CarouselItem>
          ))}
        </Carousel>
      </div>
    </div>
  )
}
