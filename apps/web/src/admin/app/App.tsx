import { useEffect, useState } from 'react'
import { AdminLayout } from '@/admin/layout/AdminLayout'
import { normalizePath, routes, type AppPath, type PageKey } from './routes'
import { pageComponents } from './pages'
import { LoginPage } from '@/admin/pages/LoginPage'
import { UnauthorizedPage } from './UnauthorizedPage'
import { useMe } from '@/admin/hooks/useAuth'

export function App({ base = '' }: { base?: string }) {
  const { data: user, isLoading, isError } = useMe()
  const stripBase = (p: string) => (p.startsWith(base) ? p.slice(base.length) || '/' : p)
  const [path, setPath] = useState<AppPath>(() => normalizePath(stripBase(window.location.pathname)))
  const pageKey: PageKey = routes[path]
  const Page = pageComponents[pageKey]

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(stripBase(window.location.pathname)))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as Element).closest('a')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (!href || href.startsWith('http') || href.startsWith('#')) return
      e.preventDefault()
      const next = normalizePath(stripBase(new URL(anchor.href, window.location.origin).pathname))
      window.history.pushState({}, '', base + next)
      setPath(next)
      window.scrollTo({ top: 0 })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  if (isLoading) return null

  if (isError || !user) return <LoginPage />

  if (user.role !== 'admin') {
    return <UnauthorizedPage role={user.role} />
  }

  return (
    <AdminLayout base={base} activePage={pageKey}>
      <Page />
    </AdminLayout>
  )
}
