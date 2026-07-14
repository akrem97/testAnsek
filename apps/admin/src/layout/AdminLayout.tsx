import type { ReactNode } from 'react'
import type { PageKey } from '@/app/routes'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

interface AdminLayoutProps {
  activePage: PageKey
  children: ReactNode
}

export function AdminLayout({ activePage, children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar activePage={activePage} />
      <div className="mr-60">
        <TopBar activePage={activePage} />
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
