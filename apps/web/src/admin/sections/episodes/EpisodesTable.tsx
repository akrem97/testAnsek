import { useState } from 'react'
import { Plus, Pencil, Trash2, Eye, Star } from 'lucide-react'
import type { Episode } from '@/admin/types/episode'
import { Button } from '@/admin/components/ui/button'
import { Input } from '@/admin/components/ui/input'
import { Badge } from '@/admin/components/ui/badge'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { Pagination } from '@/admin/components/Pagination'
import { formatDate } from '@/admin/lib/date'
import { EpisodeForm } from './EpisodeForm'

interface EpisodesTableProps {
  episodes: Episode[]
  page: number
  total: number
  onPageChange: (page: number) => void
  onAdd: (data: Record<string, string>) => void
  onEdit: (id: string, data: Record<string, string>) => void
  onDelete: (id: string) => void
}

const PER_PAGE = 8

export function EpisodesTable({
  episodes,
  page,
  total,
  onPageChange,
  onAdd,
  onEdit,
  onDelete,
}: EpisodesTableProps) {
  const [search, setSearch] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Episode | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = search
    ? episodes.filter((e) => e.title.includes(search) || (e.guestName ?? '').includes(search))
    : episodes

  return (
    <>
      <div className="bg-card rounded-xl border border-border shadow-sm">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 p-4 border-b border-border">
          <Input
            className="max-w-xs"
            placeholder="بحث في الحلقات..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button
            onClick={() => {
              setEditing(null)
              setFormOpen(true)
            }}
          >
            <Plus className="w-4 h-4" /> إضافة حلقة
          </Button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-accent text-muted-foreground text-xs uppercase">
              <tr>
                <th className="text-right px-4 py-3 font-semibold">الحلقة</th>
                <th className="text-right px-4 py-3 font-semibold">الضيف</th>
                <th className="text-right px-4 py-3 font-semibold">التاريخ</th>
                <th className="text-right px-4 py-3 font-semibold">المشاهدات</th>
                <th className="text-right px-4 py-3 font-semibold">مميزة</th>
                <th className="text-right px-4 py-3 font-semibold">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((ep) => (
                <tr key={ep._id} className="bg-card hover:bg-accent transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={`https://img.youtube.com/vi/${ep.youtubeId}/mqdefault.jpg`}
                        alt=""
                        className="w-16 h-10 rounded-lg object-cover shrink-0 bg-accent"
                      />
                      <div>
                        <p className="font-medium text-foreground line-clamp-2 max-w-xs">
                          {ep.title}
                        </p>
                        {ep.episodeNumber && (
                          <span className="text-xs text-muted-foreground">
                            حلقة #{ep.episodeNumber}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-foreground whitespace-nowrap">
                    {ep.guestName ?? '—'}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                    {formatDate(ep.createdAt)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">
                      <Eye className="w-3 h-3 text-brand" />
                      {ep.views}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {ep.isFeatured ? (
                      <Badge variant="success">
                        <Star className="w-3 h-3 mr-1" />
                        مميزة
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground text-xs">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Button
                        size="icon-sm"
                        variant="outline"
                        className="border-primary text-primary hover:bg-primary hover:text-black"
                        onClick={() => {
                          setEditing(ep)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        size="icon-sm"
                        variant="outline"
                        className="border-destructive text-destructive hover:bg-destructive hover:text-white"
                        onClick={() => setDeleteId(ep._id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-muted-foreground text-sm">
                    لا توجد حلقات
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination page={page} total={total} perPage={PER_PAGE} onChange={onPageChange} />

        <div className="px-4 py-3 border-t border-border text-xs text-muted-foreground">
          {total} حلقة
        </div>
      </div>

      <EpisodeForm
        open={formOpen}
        episode={editing}
        onSave={(data) => {
          if (editing) onEdit(editing._id, data)
          else onAdd(data)
          setFormOpen(false)
        }}
        onClose={() => setFormOpen(false)}
      />

      <ConfirmDialog
        open={deleteId !== null}
        title="حذف الحلقة"
        description="هل أنت متأكد من حذف هذه الحلقة؟ لا يمكن التراجع عن هذا الإجراء."
        onConfirm={() => {
          if (deleteId) onDelete(deleteId)
          setDeleteId(null)
        }}
        onCancel={() => setDeleteId(null)}
      />
    </>
  )
}
