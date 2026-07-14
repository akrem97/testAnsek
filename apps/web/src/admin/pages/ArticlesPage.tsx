import {
  useArticles,
  useCreateArticle,
  useUpdateArticle,
  useDeleteArticle,
} from '@/admin/hooks/useArticles'
import { ArticlesTable } from '@/admin/sections/articles/ArticlesTable'

export function ArticlesPage() {
  const { data: articles = [], isLoading } = useArticles()
  const createArticle = useCreateArticle()
  const updateArticle = useUpdateArticle()
  const deleteArticle = useDeleteArticle()

  if (isLoading) return <div className="p-8 text-muted-foreground">جاري التحميل...</div>

  return (
    <ArticlesTable
      articles={articles}
      onAdd={(formData) => createArticle.mutate(formData)}
      onEdit={(id, formData) => updateArticle.mutate({ id, formData })}
      onDelete={(id) => deleteArticle.mutate(id)}
    />
  )
}
