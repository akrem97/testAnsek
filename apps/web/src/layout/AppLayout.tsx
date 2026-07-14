import { useEffect, type ReactNode } from 'react'
import type { PageKey } from '@/app/routes'
import { initInteractions } from '@/shared/initInteractions'
import { SiteFooter } from '@/layout/SiteFooter'
import { SiteHeader } from '@/layout/SiteHeader'
import { SiteNav } from '@/layout/SiteNav'

interface AppLayoutProps {
  activePage: PageKey
  children: ReactNode
}

export function AppLayout({ activePage, children }: AppLayoutProps) {
  useEffect(() => {
    const main = document.querySelector('main')
    if (main) initInteractions(main)
  }, [activePage])

  return (
    <>
      <SiteHeader />
      <SiteNav activePage={activePage} />
      <main>{children}</main>
      <SiteFooter />
    </>
  )
}
