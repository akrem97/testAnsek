import { useTranslation } from 'react-i18next'
import { useCategories } from '@/hooks/useCategories'

export function FooterCategories() {
  const { t } = useTranslation()
  const { categories } = useCategories()

  return (
    <div>
      <div className="text-white font-extrabold text-base pb-1.5 border-b-2 border-brand inline-block mb-3.5">
        {t('footer.categories.title')}
      </div>
      <ul className="list-none p-0 m-0">
        {categories.map((cat) => (
          <li key={cat._id} className="py-1.5 border-b border-white/5 last:border-b-0">
            <a
              href="/blog"
              className="text-white/55 text-sm flex items-center gap-2 transition-all hover:text-brand hover:pe-1.5 no-underline"
            >
              <i className="fa fa-angle-left text-brand/50" />
              {cat.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
