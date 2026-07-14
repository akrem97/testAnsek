import { useState } from 'react'
import { Plus, Pencil, Trash2, Eye } from 'lucide-react'
import type { Article, ArticleStatus } from '@/admin/types/news'
import { Badge } from '@/admin/components/ui/badge'
import { Button } from '@/admin/components/ui/button'
import { Input } from '@/admin/components/ui/input'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { Pagination } from '@/admin/components/Pagination'
import { formatDate, formatNum } from '@/admin/lib/date'
import { ArticleForm } from './ArticleForm'

const PER_PAGE = 7

interface ArticlesTableProps {
  articles: Article[]
  onAdd: (formData: FormData) => void
  onEdit: (id: string, formData: FormData) => void
  onDelete: (id: string) => void
}

export function ArticlesTable({ articles, onAdd, onEdit, onDelete }: ArticlesTableProps) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<ArticleStatus | 'all'>('all')
  const [page, setPage] = useState(1)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Article | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = articles.filter((a) => {
    const matchSearch =
      a.title.includes(search) ||
      (a.author?.fullName ?? '').includes(search) ||
      (a.category?.name ?? '').includes(search)
    const matchStatus = statusFilter === 'all' || a.status === statusFilter
    return matchSearch && matchStatus
  })
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <>
      <div className="bg-card rounded-xl border border-border shadow-sm">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Input
              className="max-w-xs"
              placeholder="بحث في المقالات..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
            />
            <div className="flex items-center gap-1">
              {(
                [
                  ['all', 'الكل'],
                  ['published', 'منشور'],
                  ['draft', 'مسودة'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => {
                    setStatusFilter(val)
                    setPage(1)
                  }}
                  className={[
                    'px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap',
                    statusFilter === val
                      ? 'bg-brand text-black'
                      : 'bg-accent text-muted-foreground hover:bg-border',
                  ].join(' ')}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <Button
            onClick={() => {
              setEditing(null)
              setFormOpen(true)
            }}
          >
            <Plus className="w-4 h-4" /> إضافة مقال
          </Button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-accent text-muted-foreground text-xs uppercase">
              <tr>
                <th className="text-right px-4 py-3 font-semibold">المقال</th>
                <th className="text-right px-4 py-3 font-semibold">الكاتب</th>
                <th className="text-right px-4 py-3 font-semibold">التصنيف</th>
                <th className="text-right px-4 py-3 font-semibold">التاريخ</th>
                <th className="text-right px-4 py-3 font-semibold">الزيارات</th>
                <th className="text-right px-4 py-3 font-semibold">الحالة</th>
                <th className="text-right px-4 py-3 font-semibold">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paginated.map((article) => (
                <tr key={article._id} className="bg-card hover:bg-accent transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {article.featuredImage ? (
                        <img
                          src={`${import.meta.env.VITE_API_URL}/${article.featuredImage}`}
                          alt=""
                          className="w-12 h-9 rounded-lg object-cover shrink-0 bg-accent"
                        />
                      ) : (
                        <div className="w-12 h-9 rounded-lg bg-accent shrink-0" />
                      )}
                      <span className="font-medium text-foreground line-clamp-2 max-w-xs">
                        {article.title}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-foreground whitespace-nowrap">
                    {article.author?.fullName ?? '—'}
                  </td>
                  <td className="px-4 py-3">
                    {article.category ? <Badge>{article.category.name}</Badge> : '—'}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                    {formatDate(article.createdAt)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">
                      <Eye className="w-3 h-3 text-brand" />
                      {formatNum(article.views)}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {article.status === 'published' && <Badge variant="success">منشور</Badge>}
                    {article.status === 'draft' && <Badge variant="outline">مسودة</Badge>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Button
                        size="icon-sm"
                        variant="outline"
                        className="border-primary text-primary hover:bg-primary hover:text-black"
                        onClick={() => {
                          setEditing(article)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        size="icon-sm"
                        variant="outline"
                        className="border-destructive text-destructive hover:bg-destructive hover:text-white"
                        onClick={() => setDeleteId(article._id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-muted-foreground text-sm">
                    لا توجد نتائج
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination page={page} total={filtered.length} perPage={PER_PAGE} onChange={setPage} />

        <div className="px-4 py-3 border-t border-border text-xs text-muted-foreground">
          {filtered.length} من {articles.length} مقال
        </div>
      </div>

      <ArticleForm
        open={formOpen}
        article={editing}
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
        title="حذف المقال"
        description="هل أنت متأكد من حذف هذا المقال؟ لا يمكن التراجع عن هذا الإجراء."
        onConfirm={() => {
          if (deleteId !== null) onDelete(deleteId)
          setDeleteId(null)
        }}
        onCancel={() => setDeleteId(null)}
      />
    </>
  )
}
