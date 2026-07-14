import { useMemo, useState } from 'react'
import { useEpisodes, type Episode } from '@/hooks/useEpisodes'
import { useYoutubeStats } from '@/hooks/useYoutubeStats'

function YoutubeEmbed({ youtubeId, title }: { youtubeId: string; title: string }) {
  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black">
      <iframe
        src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
      />
    </div>
  )
}

function VideoCard({
  ep,
  views,
  active,
  onClick,
}: {
  ep: Episode
  views: string | undefined
  active: boolean
  onClick: () => void
}) {
  const date = new Date(ep.publishDate || ep.createdAt).toLocaleDateString('ar-TN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <button
      onClick={onClick}
      className={[
        'w-full text-right flex gap-3 p-3 rounded-xl transition-all border',
        active
          ? 'bg-brand/10 border-brand/40'
          : 'bg-white border-neutral-100 hover:border-brand/30 hover:bg-neutral-50',
      ].join(' ')}
    >
      <div className="shrink-0 w-28 h-16 rounded-lg overflow-hidden relative bg-neutral-200">
        <img
          src={`https://img.youtube.com/vi/${ep.youtubeId}/mqdefault.jpg`}
          alt={ep.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/25">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center ${
              active ? 'bg-brand' : 'bg-white/90'
            }`}
          >
            <i
              className={`fa fa-play text-[10px] mr-[-1px] ${
                active ? 'text-white' : 'text-neutral-800'
              }`}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold text-neutral-800 leading-snug line-clamp-2 mb-1.5">
          {ep.title}
        </p>
        <div className="flex items-center gap-2 text-[11px] text-neutral-400">
          <span>
            <i className="fa fa-calendar-o ml-1" />
            {date}
          </span>
          {views && (
            <span>
              <i className="fa fa-eye ml-1" />
              {views}
            </span>
          )}
        </div>
      </div>
    </button>
  )
}

export function PodcastPage() {
  const { episodes, isLoading, page, totalPages, setPage } = useEpisodes()
  const [activeId, setActiveId] = useState<string | null>(null)

  const active = episodes.find((e) => e._id === activeId) ?? episodes[0] ?? null

  const videoIds = useMemo(() => episodes.map((e) => e.youtubeId), [episodes])
  const { stats } = useYoutubeStats(videoIds)

  const activeStats = active ? stats[active.youtubeId] : undefined
  const activeDate = active
    ? new Date(active.publishDate || active.createdAt).toLocaleDateString('ar-TN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-32 text-neutral-400">جاري التحميل...</div>
    )
  }

  if (!active) {
    return (
      <div className="flex items-center justify-center py-32 text-neutral-400">
        لا توجد حلقات بعد
      </div>
    )
  }

  return (
    <>
      {/* ── Hero ─────────────────────────────────────── */}
      <div className="w-full bg-[#0c0c0e] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-right">
            <div className="inline-flex items-center gap-2 bg-red-500/15 text-red-400 text-xs font-bold px-4 py-1.5 rounded-full mb-5">
              <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
              بودكاست سياسي{' '}
            </div>
            <h1 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-3">
              عامر عياد
              <br />
              <span className="text-brand text-2xl md:text-3xl font-bold">
                حوارات وتحليلات سياسية
              </span>
            </h1>
            <p className="text-white/50 text-sm leading-relaxed max-w-lg mt-3">
              تحليل معمّق للشأن التونسي والعربي.
            </p>
          </div>

          <div className="flex gap-4 text-center shrink-0">
            {[
              { value: episodes.length.toString(), label: 'حلقة' },
              { value: 'أنساق', label: 'القناة' },
              { value: 'سياسة', label: 'التخصص' },
            ].map((s) => (
              <div key={s.label} className="bg-white/5 rounded-2xl px-5 py-4">
                <div className="text-brand text-xl font-extrabold">{s.value}</div>
                <div className="text-white/40 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main ─────────────────────────────────────── */}
      <div className="w-full bg-[#f8f8f8] py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-12 gap-6">
            {/* Player */}
            <div className="col-span-12 lg:col-span-8">
              <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden">
                <YoutubeEmbed youtubeId={active.youtubeId} title={active.title} />
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-3 text-xs text-neutral-400">
                    <span className="bg-red-100 text-red-500 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                      سياسة
                    </span>
                    <span>
                      <i className="fa fa-calendar-o ml-1" />
                      {activeDate}
                    </span>
                    {activeStats && (
                      <>
                        <span>
                          <i className="fa fa-eye ml-1" />
                          {activeStats.viewCount} مشاهدة
                        </span>
                        <span>
                          <i className="fa fa-thumbs-o-up ml-1" />
                          {activeStats.likeCount} إعجاب
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-neutral-900 leading-snug mb-3">
                    {active.title}
                  </h2>
                  {active.description && (
                    <p className="text-sm text-neutral-500 leading-relaxed mb-3">
                      {active.description}
                    </p>
                  )}
                  <div className="flex items-center gap-3 pt-4 border-t border-neutral-100">
                    <div className="w-10 h-10 rounded-full bg-brand/15 flex items-center justify-center">
                      <i className="fa fa-microphone text-brand" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-neutral-800">
                        {active.guestName || 'عامر عياد'}
                      </p>
                      <p className="text-xs text-neutral-400">كاتب وإعلامي تونسي · قناة الزيتونة</p>
                    </div>
                    <a
                      href={`https://www.youtube.com/watch?v=${active.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-auto flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors no-underline"
                    >
                      <i className="fa fa-youtube-play" />
                      شاهد على يوتيوب
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Playlist */}
            <div className="col-span-12 lg:col-span-4">
              <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-4 sticky top-4">
                <h3 className="font-bold text-neutral-800 text-sm mb-4 flex items-center gap-2">
                  <i className="fa fa-list-ul text-brand" />
                  قائمة الحلقات
                  <span className="mr-auto text-xs font-normal text-neutral-400">
                    {episodes.length} حلقة
                  </span>
                </h3>
                <div className="space-y-2 max-h-[540px] overflow-y-auto pl-1">
                  {episodes.map((ep) => (
                    <VideoCard
                      key={ep._id}
                      ep={ep}
                      views={stats[ep.youtubeId]?.viewCount}
                      active={ep._id === active._id}
                      onClick={() => setActiveId(ep._id)}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center justify-between pt-3 mt-2 border-t border-neutral-100">
                    <button
                      onClick={() => {
                        setPage(page - 1)
                        setActiveId(null)
                      }}
                      disabled={page === 1}
                      className="text-xs px-3 py-1.5 rounded-lg border border-neutral-200 text-neutral-600 hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <i className="fa fa-chevron-right ml-1" />
                      السابق
                    </button>
                    <span className="text-xs text-neutral-400">
                      {page} / {totalPages}
                    </span>
                    <button
                      onClick={() => {
                        setPage(page + 1)
                        setActiveId(null)
                      }}
                      disabled={page === totalPages}
                      className="text-xs px-3 py-1.5 rounded-lg border border-neutral-200 text-neutral-600 hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      التالي
                      <i className="fa fa-chevron-left mr-1" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
