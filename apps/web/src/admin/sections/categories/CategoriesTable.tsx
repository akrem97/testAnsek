import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import type { Category } from '@/admin/types/news'
import { Button } from '@/admin/components/ui/button'
import { Input } from '@/admin/components/ui/input'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { Pagination } from '@/admin/components/Pagination'
import { CategoryForm } from './CategoryForm'

const PER_PAGE = 7

interface CategoriesTableProps {
  categories: Category[]
  onAdd: (formData: FormData) => void
  onEdit: (id: string, formData: FormData) => void
  onDelete: (id: string) => void
}

export function CategoriesTable({ categories, onAdd, onEdit, onDelete }: CategoriesTableProps) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Category | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = categories.filter((c) => c.name.includes(search) || c.slug.includes(search))
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <>
      <div className="bg-card rounded-xl border border-border shadow-sm">
        <div className="flex items-center justify-between gap-4 p-4 border-b border-border">
          <Input
            className="max-w-xs"
            placeholder="بحث في التصنيفات..."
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
            <Plus className="w-4 h-4" /> إضافة تصنيف
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-accent text-muted-foreground text-xs uppercase">
              <tr>
                <th className="text-right px-4 py-3 font-semibold">الاسم</th>
                <th className="text-right px-4 py-3 font-semibold">Slug</th>
                <th className="text-right px-4 py-3 font-semibold">الوصف</th>
                <th className="text-right px-4 py-3 font-semibold">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paginated.map((cat) => (
                <tr key={cat._id} className="bg-card hover:bg-accent transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">
                    <div className="flex items-center gap-2">
                      {cat.image && (
                        <img
                          src={`${import.meta.env.VITE_API_URL}/${cat.image}`}
                          alt={cat.name}
                          className="w-8 h-8 rounded object-cover"
                        />
                      )}
                      {cat.name}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground font-mono text-xs" dir="ltr">
                    {cat.slug}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs max-w-xs truncate">
                    {cat.description ?? '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Button
                        size="icon-sm"
                        variant="outline"
                        className="border-primary text-primary hover:bg-primary hover:text-black"
                        onClick={() => {
                          setEditing(cat)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        size="icon-sm"
                        variant="outline"
                        className="border-destructive text-destructive hover:bg-destructive hover:text-white"
                        onClick={() => setDeleteId(cat._id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination page={page} total={filtered.length} perPage={PER_PAGE} onChange={setPage} />

        <div className="px-4 py-3 border-t border-border text-xs text-muted-foreground">
          {filtered.length} من {categories.length} تصنيف
        </div>
      </div>

      <CategoryForm
        open={formOpen}
        category={editing}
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
        title="حذف التصنيف"
        description="هل أنت متأكد من حذف هذا التصنيف؟"
        onConfirm={() => {
          if (deleteId !== null) onDelete(deleteId)
          setDeleteId(null)
        }}
        onCancel={() => setDeleteId(null)}
      />
    </>
  )
}
