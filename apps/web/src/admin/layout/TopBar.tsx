import { useEffect, useRef, useState } from 'react'
import { User, ChevronDown, Settings, LogOut } from 'lucide-react'
import { pages, type PageKey } from '@/admin/app/routes'
import { useLogout } from '@/admin/hooks/useAuth'

interface TopBarProps {
  base?: string
  activePage: PageKey
}

const menuItems = [
  { Icon: Settings, label: 'الإعدادات', href: '/settings' },
  { Icon: LogOut, label: 'تسجيل الخروج', href: '#logout', danger: true },
]

export function TopBar({ base = '', activePage }: TopBarProps) {
  const current = pages.find((p) => p.key === activePage)
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { mutate: logout } = useLogout()

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  return (
    <header className="h-14 bg-card border-b border-border flex items-center justify-between px-6 sticky top-0 z-30">
      <h1 className="text-base font-bold text-foreground">{current?.label}</h1>

      <div className="flex items-center gap-3">
        {/* User dropdown */}
        <div ref={ref} className="relative">
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-accent transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center">
              <User className="w-4 h-4 text-brand" />
            </div>
            <ChevronDown
              className={`w-3 h-3 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`}
            />
          </button>

          {open && (
            <div className="absolute top-full left-0 mt-2 w-48 bg-card rounded-xl border border-border shadow-lg py-1 z-50">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href === '#logout' ? item.href : `${base}${item.href}`}
                  onClick={(e) => {
                    e.preventDefault()
                    setOpen(false)
                    if (item.href === '#logout') {
                      logout()
                    } else {
                      window.history.pushState({}, '', `${base}${item.href}`)
                      window.dispatchEvent(new PopStateEvent('popstate'))
                    }
                  }}
                  className={[
                    'flex items-center gap-3 px-4 py-2.5 text-sm transition-colors',
                    item.danger
                      ? 'text-red-400 hover:bg-accent'
                      : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                  ].join(' ')}
                >
                  <item.Icon className="w-4 h-4" />
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
