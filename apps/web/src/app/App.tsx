import { useEffect, useState } from 'react'
import { AppLayout } from '../layout/AppLayout'
import { normalizePath, routes, type PageKey } from './routes'
import { pageComponents } from './pages'
import { App as AdminApp } from '@/admin/app/App'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import adminQueryClient from '@/admin/lib/queryClient'
import '@/admin/index.css'

const ADMIN_BASE = '/administratoransek'

export function App() {
  // If current path is for admin, render the admin app.
  const isAdmin = window.location.pathname.startsWith(ADMIN_BASE)

  const [pageKey, setPageKey] = useState<PageKey>(
    () => routes[normalizePath(window.location.pathname)] ?? 'home'
  )

  useEffect(() => {
    const onPopState = () => setPageKey(routes[normalizePath(window.location.pathname)] ?? 'home')
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const anchor = target.closest('a')
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:'))
        return

      const realPathname = new URL(anchor.href, window.location.origin).pathname

      // Let admin links be handled by admin app (but still push a history entry so the top-level detects it)
      if (realPathname.startsWith(ADMIN_BASE)) {
        event.preventDefault()
        window.history.pushState({}, '', realPathname)
        // leave pageKey as-is; top-level will re-render and show AdminApp
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      const key = routes[normalizePath(realPathname)] ?? 'home'

      event.preventDefault()
      window.history.pushState({}, '', realPathname)
      setPageKey(key)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  if (isAdmin) {
    return (
      <QueryClientProvider client={adminQueryClient}>
        <AdminApp base={ADMIN_BASE} />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    )
  }

  const Page = pageComponents[pageKey]

  return (
    <AppLayout activePage={pageKey}>
      <Page key={window.location.pathname} />
    </AppLayout>
  )
}
