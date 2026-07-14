import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { pages, type PageKey } from '@/app/routes'
import { useCategories } from '@/hooks/useCategories'
import { useSubcategories } from '@/hooks/useSubcategories'
import type { Category } from '@/types/news'

interface SiteNavProps {
  activePage: PageKey
}

function CategoryDropdown({ cat }: { cat: Category }) {
  const { subcategories } = useSubcategories(cat._id)
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLLIElement>(null)

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <li ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative inline-flex items-center gap-1 px-4 py-4 font-semibold text-sm text-[#1d1d1d] hover:text-brand transition-colors whitespace-nowrap max-md:w-full max-md:border-b max-md:border-neutral-100 max-md:px-5 max-md:py-3"
      >
        {cat.name}
        {subcategories.length > 0 && (
          <i
            className={`fa fa-angle-down text-[10px] transition-transform ${open ? 'rotate-180' : ''}`}
          />
        )}
      </button>
      {open && subcategories.length > 0 && (
        <ul
          className="absolute top-full right-0 bg-white shadow-xl border border-neutral-100 rounded-xl py-2 min-w-[180px] z-50 list-none m-0 p-2"
          style={{ animation: 'dropIn 0.18s ease' }}
        >
          {subcategories.map((sub) => (
            <li key={sub._id}>
              <a
                href="/blog"
                className="flex items-center gap-2 px-3 py-2 text-sm text-neutral-600 hover:text-brand hover:bg-brand/5 rounded-lg transition-colors no-underline"
                onClick={() => setOpen(false)}
              >
                <i className="fa fa-angle-left text-brand/50 text-xs" />
                {sub.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

export function SiteNav({ activePage }: SiteNavProps) {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { categories } = useCategories()

  useEffect(() => {
    setMenuOpen(false)
  }, [activePage])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={[
        'w-full bg-white border-b border-neutral-100 z-40 transition-shadow duration-300',
        scrolled ? 'sticky top-0 shadow-md' : '',
      ].join(' ')}
    >
      <div className="max-w-7xl mx-auto px-4">
        <nav className="relative flex items-center justify-between">
          {/* Mobile: hamburger + logo */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="w-9 h-9 flex items-center justify-center border border-neutral-200 rounded-lg text-neutral-600 hover:text-brand hover:border-brand transition-colors"
              aria-label="القائمة"
            >
              <i className={`fa ${menuOpen ? 'fa-times' : 'fa-bars'}`} />
            </button>
            <a href="/">
              <img
                src="/images/Design sans titre (34).png"
                alt={t('common.siteName')}
                className="h-10 block"
              />
            </a>
          </div>

          {/* Desktop menu */}
          <div
            className={[
              'w-full md:block',
              menuOpen
                ? 'block absolute top-full right-0 left-0 bg-white border-b border-neutral-100 shadow-lg z-50 pb-2'
                : 'hidden',
            ].join(' ')}
          >
            <ul className="list-none m-0 p-0 flex flex-col md:flex-row md:items-center md:flex-wrap">
              {/* Static pages (home, blog, podcast, contact) */}
              {pages
                .filter((p) => p.inNav)
                .map(({ key, path, labelKey }) => {
                  const isActive = activePage === key
                  return (
                    <li key={key}>
                      <a
                        href={path}
                        className={[
                          'relative inline-flex items-center px-4 py-4 font-semibold text-sm whitespace-nowrap transition-colors',
                          'max-md:block max-md:border-b max-md:border-neutral-100 max-md:px-5 max-md:py-3',
                          isActive ? 'text-brand' : 'text-[#1d1d1d] hover:text-brand',
                        ].join(' ')}
                      >
                        {t(labelKey)}
                        <span
                          className={[
                            'absolute bottom-0 right-4 left-4 h-[3px] bg-brand rounded-t-sm transition-transform duration-300 origin-right max-md:hidden',
                            isActive ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100',
                          ].join(' ')}
                        />
                      </a>
                    </li>
                  )
                })}

              {/* Separator */}
              {categories.length > 0 && (
                <li className="hidden md:block w-px h-5 bg-neutral-200 mx-1" />
              )}

              {/* Dynamic categories with subcategory dropdowns */}
              {categories.map((cat) => (
                <CategoryDropdown key={cat._id} cat={cat} />
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </div>
  )
}
