import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { useSocialLinks } from '@/hooks/useSocialLinks'

export function FooterAbout() {
  const { t } = useTranslation()
  const socialLinks = useSocialLinks()

  return (
    <div>
      <img
        src="/images/Design sans titre (34).png"
        alt={t('common.siteName')}
        className="h-20 mb-5 bg-white rounded-xl px-3 py-1"
      />
      <div className="text-white font-extrabold text-base pb-1.5 border-b-2 border-brand inline-block mb-3.5">
        {t('footer.about.title')}
      </div>
      <p className="text-[#b0b0b0] text-sm leading-[1.8]">{t('footer.about.description')}</p>
      <div className="flex gap-2 mt-4">
        {socialLinks.map((link) => (
          <Button
            key={link.icon}
            asChild
            variant="ghost"
            size="icon"
            className="w-10 h-10 rounded-full bg-white/10 text-white/70 hover:bg-brand hover:text-white"
          >
            <a href={link.url} target="_blank" rel="noreferrer" aria-label={link.label}>
              <i className={`fa ${link.icon}`} />
            </a>
          </Button>
        ))}
      </div>
    </div>
  )
}
