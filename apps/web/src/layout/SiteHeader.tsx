import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTrendingArticles } from '@/hooks/useTrendingArticles'
import { useSocialLinks } from '@/hooks/useSocialLinks'

function getToday() {
  const d = new Date()
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function BreakingTicker() {
  const { articles } = useTrendingArticles(5)
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (articles.length < 2) return
    timer.current = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIndex((i) => (i + 1) % articles.length)
        setVisible(true)
      }, 400)
    }, 5000)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [articles.length])

  const current = articles[index]
  if (!current) return null

  return (
    <a
      href={`/article/${current.slug}`}
      className={`text-white/80 hover:text-white text-xs transition-all duration-400 truncate ${visible ? 'opacity-100' : 'opacity-0'}`}
      style={{ transition: 'opacity 0.4s' }}
    >
      {current.title}
    </a>
  )
}

export function SiteHeader() {
  const { t } = useTranslation()
  const socialLinks = useSocialLinks()

  return (
    <>
      {/* Top bar */}
      <div className="w-full bg-[#1a1a1a] text-white border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between gap-3">
          {/* Date */}
          <span className="hidden sm:flex items-center gap-1.5 text-white/45 text-[11px] shrink-0">
            <i className="fa fa-clock-o text-brand text-xs" />
            {getToday()}
          </span>

          {/* Breaking news ticker */}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="bg-brand text-black text-[10px] font-extrabold px-2.5 py-0.5 rounded shrink-0 tracking-wider">
              {t('header.trendingBadge')}
            </span>
            <div className="min-w-0 flex-1 overflow-hidden">
              <BreakingTicker />
            </div>
          </div>

          {/* Social */}
          <div className="hidden sm:flex items-center gap-1 shrink-0">
            {socialLinks.map(({ icon, url, label }) => (
              <a
                key={icon}
                href={url}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="w-6 h-6 flex items-center justify-center text-white/40 hover:text-brand transition-colors text-xs"
              >
                <i className={`fa ${icon}`} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Logo bar */}
      <div className="w-full bg-white border-b border-neutral-100 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <a href="/" className="shrink-0">
            <img
              src="/images/Design sans titre (34).png"
              alt={t('common.siteName')}
              className="h-16 w-auto"
            />
          </a>

          {/* Search bar */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <input
                type="search"
                placeholder="ابحث في الأخبار..."
                className="w-full bg-neutral-50 border border-neutral-200 rounded-full px-4 py-2 text-sm pr-10 outline-none focus:border-brand transition-colors text-right"
              />
              <i className="fa fa-search absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 text-sm" />
            </div>
          </div>

          {/* Social */}
          <div className="flex items-center gap-1.5 shrink-0">
            {socialLinks.map(({ icon, url, label }) => (
              <a
                key={icon}
                href={url}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-500 text-sm transition-all hover:border-brand hover:text-brand hover:bg-brand/5"
              >
                <i className={`fa ${icon}`} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
