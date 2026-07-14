import { MostPopular } from '@/components/MostPopular'
import { TagsSidebar } from '@/components/TagsSidebar'

interface NewsSidebarProps {
  activeTag?: string | null
  onTagClick?: (tag: string) => void
}

export function NewsSidebar({ activeTag, onTagClick }: NewsSidebarProps) {
  return (
    <div className="col-span-12 md:col-span-4 animate-box" data-animate-effect="fadeInRight">
      <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6 md:sticky md:top-4">
        <TagsSidebar activeTag={activeTag} onTagClick={onTagClick} />
        <div className="mt-6">
          <MostPopular />
        </div>
      </div>
    </div>
  )
}
