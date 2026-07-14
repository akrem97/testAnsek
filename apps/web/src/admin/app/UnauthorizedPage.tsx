import { Button } from '@/admin/components/ui/button'
import { useLogout } from '@/admin/hooks/useAuth'

interface UnauthorizedPageProps {
  role: string
}

export function UnauthorizedPage({ role }: UnauthorizedPageProps) {
  const logout = useLogout()

  return (
    <div className="min-h-screen p-8 text-red-400 bg-[#111827]">
      <h1 className="text-xl font-semibold mb-4">غير مصرح</h1>
      <p className="mb-4">هذا القسم مخصص لمشرفي النظام فقط. يرجى تسجيل الدخول بحساب مشرف لعرض لوحة التحكم.</p>
      <p className="mb-6 text-sm text-muted-foreground">الدور الحالي: {role ?? 'غير معروف'}</p>
      <Button
        variant="outline"
        onClick={() => logout.mutate()}
        disabled={logout.isPending}
      >
        تسجيل الخروج
      </Button>
    </div>
  )
}
