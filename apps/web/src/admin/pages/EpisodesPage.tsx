import { useState } from 'react'
import {
  useEpisodes,
  useCreateEpisode,
  useUpdateEpisode,
  useDeleteEpisode,
} from '@/admin/hooks/useEpisodes'
import { EpisodesTable } from '@/admin/sections/episodes/EpisodesTable'

export function EpisodesPage() {
  const [page, setPage] = useState(1)
  const { data, isLoading } = useEpisodes(page)
  const createEpisode = useCreateEpisode()
  const updateEpisode = useUpdateEpisode()
  const deleteEpisode = useDeleteEpisode()

  if (isLoading) return <div className="p-8 text-muted-foreground">جاري التحميل...</div>

  return (
    <EpisodesTable
      episodes={data?.data ?? []}
      page={page}
      total={data?.pagination.total ?? 0}
      onPageChange={setPage}
      onAdd={(d) => createEpisode.mutate(d)}
      onEdit={(id, d) => updateEpisode.mutate({ id, data: d })}
      onDelete={(id) => deleteEpisode.mutate(id)}
    />
  )
}
