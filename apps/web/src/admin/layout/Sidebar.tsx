import { ExternalLink } from 'lucide-react'
import { pages, type PageKey } from '@/admin/app/routes'

interface SidebarProps {
  base?: string
  activePage: PageKey
}

export function Sidebar({ base = '', activePage }: SidebarProps) {
  return (
    <aside className="fixed top-0 right-0 h-screen w-60 bg-[#1a1f2e] text-white flex flex-col z-40">
      {/* Logo */}
      <div className="px-6 py-4 border-b border-white/10 flex items-center justify-center">
        <img
          src="/images/logo.png"
          alt="24 News"
          className="h-10 w-auto object-contain brightness-0 invert"
        />
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {pages.map(({ key, path, label, Icon }) => {
          const isActive = activePage === key
          return (
            <a
              key={key}
              href={`${base}${path}`}
              className={[
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                isActive
                  ? 'bg-brand text-black'
                  : 'text-white/65 hover:text-white hover:bg-white/8',
              ].join(' ')}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </a>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-white/10">
        <a
          href="http://localhost:5173"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-xs text-white/40 hover:text-white/70 transition-colors"
        >
          <ExternalLink className="w-3 h-3" />
          عرض الموقع
        </a>
      </div>
    </aside>
  )
}
