import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { pages } from '@/app/routes'
import { ScrollToTop } from '@/layout/ScrollToTop'
import { FooterAbout } from '@/layout/footer/FooterAbout'
import { FooterCategories } from '@/layout/footer/FooterCategories'
import { FooterMostViewed } from '@/layout/footer/FooterMostViewed'
import { FooterNewsletter } from '@/layout/footer/FooterNewsletter'

export function SiteFooter() {
  const { t } = useTranslation()

  return (
    <footer>
      <div className="w-full bg-[#1a1a1a] text-white pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-white/10">
            <FooterAbout />
            <FooterCategories />
            <FooterMostViewed />
          </div>
          <FooterNewsletter />
        </div>
      </div>

      <div className="w-full bg-[#111]">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/50">
            <span>{t('footer.copyright')}</span>
            <div className="flex gap-1">
              {pages
                .filter((p) => p.inNav)
                .map(({ key, path, labelKey }) => (
                  <Button
                    key={key}
                    asChild
                    variant="ghost"
                    size="sm"
                    className="text-[#b0b0b0] hover:text-brand hover:bg-transparent"
                  >
                    <a href={path}>{t(labelKey)}</a>
                  </Button>
                ))}
            </div>
          </div>
        </div>
      </div>

      <ScrollToTop />
    </footer>
  )
}
