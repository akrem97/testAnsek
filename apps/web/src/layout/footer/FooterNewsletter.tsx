import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function FooterNewsletter() {
  const { t } = useTranslation()

  return (
    <div className="py-8 border-b border-white/10">
      <div className="max-w-xl mx-auto text-center">
        <h4 className="text-lg font-bold text-white mb-1">{t('footer.newsletter.title')}</h4>
        <p className="text-white/50 text-sm mb-5">{t('footer.newsletter.subtitle')}</p>
        <div className="flex flex-col sm:flex-row bg-white/5 border border-white/15 rounded-lg overflow-hidden">
          <div className="flex flex-1 min-w-0">
            <span className="flex items-center px-4 text-white/40 shrink-0">
              <i className="fa fa-envelope" />
            </span>
            <Input
              type="email"
              placeholder={t('footer.newsletter.placeholder')}
              className="flex-1 bg-transparent border-none text-white placeholder:text-white/45 focus-visible:ring-0 rounded-none h-12 min-w-0"
            />
          </div>
          <Button className="shrink-0 rounded-none h-12 px-6 bg-brand text-white hover:bg-brand/90 gap-2 sm:rounded-none rounded-b-lg">
            <i className="fa fa-paper-plane-o" />
            {t('footer.newsletter.button')}
          </Button>
        </div>
      </div>
    </div>
  )
}
