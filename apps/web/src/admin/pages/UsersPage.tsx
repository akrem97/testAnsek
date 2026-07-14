import { useUsers, useCreateUser, useUpdateUser, useDeleteUser } from '@/admin/hooks/useUsers'
import { UsersTable } from '@/admin/sections/users/UsersTable'

export function UsersPage() {
  const { data: users = [], isLoading } = useUsers()
  const createUser = useCreateUser()
  const updateUser = useUpdateUser()
  const deleteUser = useDeleteUser()

  if (isLoading) return <div className="p-8 text-muted-foreground">جاري التحميل...</div>

  return (
    <UsersTable
      users={users}
      onAdd={(formData) => createUser.mutate(formData)}
      onEdit={(id, formData) => updateUser.mutate({ id, formData })}
      onDelete={(id) => deleteUser.mutate(id)}
    />
  )
}
