import { useTranslation } from 'react-i18next'
import { useTrendingArticles } from '@/hooks/useTrendingArticles'
import { Carousel, CarouselItem } from '@/components/ui/carousel'
import { SectionHeading } from '@/components/ui/section-heading'
import { imgUrl, formatDate } from '@/lib/api'

interface NewsCarouselProps {
  carouselId?: string
  titleKey?: string
}

export function NewsCarousel({
  carouselId = 'slider2',
  titleKey = 'sections.news',
}: NewsCarouselProps) {
  const { t } = useTranslation()
  const { articles } = useTrendingArticles(8)

  return (
    <div className="w-full pb-6 pt-5 bg-[#f8f8f8]">
      <div className="max-w-7xl mx-auto px-4 animate-box">
        <SectionHeading title={t(titleKey)} />
        <Carousel id={carouselId}>
          {articles.map((article) => (
            <CarouselItem key={article._id}>
              <a href={`/article/${article.slug}`} className="block group no-underline p-1">
                <div className="bg-white rounded-xl overflow-hidden shadow-sm transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-1 flex flex-col h-full">
                  <div className="h-44 overflow-hidden shrink-0">
                    <img
                      src={imgUrl(article.featuredImage)}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-3 flex flex-col flex-1">
                    {article.category && (
                      <span className="inline-block bg-brand/10 text-brand text-[10px] font-bold px-2 py-0.5 rounded mb-1.5 w-fit">
                        {article.category.name}
                      </span>
                    )}
                    <h3 className="text-[13px] text-neutral-800 font-semibold leading-snug line-clamp-2 group-hover:text-brand transition-colors flex-1">
                      {article.title}
                    </h3>
                    <div className="text-neutral-400 text-xs mt-2 flex items-center gap-1">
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
