import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import type { User } from '@/admin/types/user'
import { Badge } from '@/admin/components/ui/badge'
import { Button } from '@/admin/components/ui/button'
import { Input } from '@/admin/components/ui/input'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { Pagination } from '@/admin/components/Pagination'
import { formatDate } from '@/admin/lib/date'
import { UserForm } from './UserForm'

const PER_PAGE = 7

const roleLabel: Record<string, string> = {
  admin: 'مدير',
  user: 'مستخدم',
}

const roleBadgeVariant: Record<string, 'default' | 'outline'> = {
  admin: 'default',
  user: 'outline',
}

interface UsersTableProps {
  users: User[]
  onAdd: (formData: FormData) => void
  onEdit: (id: string, formData: FormData) => void
  onDelete: (id: string) => void
}

export function UsersTable({ users, onAdd, onEdit, onDelete }: UsersTableProps) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<User | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = users.filter((u) => u.fullName.includes(search) || u.email.includes(search))
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <>
      <div className="bg-card rounded-xl border border-border shadow-sm">
        <div className="flex items-center justify-between gap-4 p-4 border-b border-border">
          <Input
            className="max-w-xs"
            placeholder="بحث في المستخدمين..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
          />
          <Button
            onClick={() => {
              setEditing(null)
              setFormOpen(true)
            }}
          >
            <Plus className="w-4 h-4" /> إضافة مستخدم
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-accent text-muted-foreground text-xs uppercase">
              <tr>
                <th className="text-right px-4 py-3 font-semibold">المستخدم</th>
                <th className="text-right px-4 py-3 font-semibold">الصلاحية</th>
                <th className="text-right px-4 py-3 font-semibold">تاريخ الانضمام</th>
                <th className="text-right px-4 py-3 font-semibold">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paginated.map((user) => (
                <tr key={user._id} className="bg-card hover:bg-accent transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {user.profileImage ? (
                        <img
                          src={`${import.meta.env.VITE_API_URL}/${user.profileImage}`}
                          alt=""
                          className="w-9 h-9 rounded-full object-cover border border-border"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-accent border border-border flex items-center justify-center text-muted-foreground text-xs font-bold">
                          {user.fullName.charAt(0)}
                        </div>
                      )}
                      <div>
                        <div className="font-medium text-foreground">{user.fullName}</div>
                        <div className="text-xs text-muted-foreground" dir="ltr">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={roleBadgeVariant[user.role]}>{roleLabel[user.role]}</Badge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                    {formatDate(user.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Button
                        size="icon-sm"
                        variant="outline"
                        className="border-primary text-primary hover:bg-primary hover:text-black"
                        onClick={() => {
                          setEditing(user)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        size="icon-sm"
                        variant="outline"
                        className="border-destructive text-destructive hover:bg-destructive hover:text-white"
                        onClick={() => setDeleteId(user._id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-10 text-muted-foreground text-sm">
                    لا توجد نتائج
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination page={page} total={filtered.length} perPage={PER_PAGE} onChange={setPage} />

        <div className="px-4 py-3 border-t border-border text-xs text-muted-foreground">
          {filtered.length} من {users.length} مستخدم
        </div>
      </div>

      <UserForm
        open={formOpen}
        user={editing}
        onSave={(formData) => {
          if (editing) {
            onEdit(editing._id, formData)
          } else {
            onAdd(formData)
          }
          setFormOpen(false)
        }}
        onClose={() => setFormOpen(false)}
      />

      <ConfirmDialog
        open={deleteId !== null}
        title="حذف المستخدم"
        description="هل أنت متأكد من حذف هذا المستخدم؟"
        onConfirm={() => {
          if (deleteId !== null) onDelete(deleteId)
          setDeleteId(null)
        }}
        onCancel={() => setDeleteId(null)}
      />
    </>
  )
}
