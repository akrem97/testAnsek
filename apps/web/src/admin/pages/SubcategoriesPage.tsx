import {
  useSubcategories,
  useCreateSubcategory,
  useUpdateSubcategory,
  useDeleteSubcategory,
} from '@/admin/hooks/useSubcategories'
import { useCategories } from '@/admin/hooks/useCategories'
import { SubcategoriesTable } from '@/admin/sections/subcategories/SubcategoriesTable'

export function SubcategoriesPage() {
  const { data: subcategories = [], isLoading } = useSubcategories()
  const { data: categories = [] } = useCategories()
  const createSubcategory = useCreateSubcategory()
  const updateSubcategory = useUpdateSubcategory()
  const deleteSubcategory = useDeleteSubcategory()

  if (isLoading) return <div className="p-8 text-muted-foreground">جاري التحميل...</div>

  return (
    <SubcategoriesTable
      subcategories={subcategories}
      categories={categories}
      onAdd={(body) => createSubcategory.mutate(body)}
      onEdit={(id, body) => updateSubcategory.mutate({ id, body })}
      onDelete={(id) => deleteSubcategory.mutate(id)}
    />
  )
}
