import type { ReactNode } from 'react'
import type { PageKey } from '@/admin/app/routes'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

interface AdminLayoutProps {
  base?: string
  activePage: PageKey
  children: ReactNode
}

export function AdminLayout({ base = '', activePage, children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar base={base} activePage={activePage} />
      <div className="mr-60">
        <TopBar base={base} activePage={activePage} />
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
