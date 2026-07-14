import {
  useCategories,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
} from '@/hooks/useCategories'
import { CategoriesTable } from '@/sections/categories/CategoriesTable'

export function CategoriesPage() {
  const { data: categories = [], isLoading } = useCategories()
  const createCategory = useCreateCategory()
  const updateCategory = useUpdateCategory()
  const deleteCategory = useDeleteCategory()

  if (isLoading) return <div className="p-8 text-muted-foreground">جاري التحميل...</div>

  return (
    <CategoriesTable
      categories={categories}
      onAdd={(formData) => createCategory.mutate(formData)}
      onEdit={(id, formData) => updateCategory.mutate({ id, formData })}
      onDelete={(id) => deleteCategory.mutate(id)}
    />
  )
}
