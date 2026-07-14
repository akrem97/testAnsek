import axios from 'axios'
import { useDashboard } from '@/admin/hooks/useDashboard'
import { StatCard } from '@/admin/components/StatCard'
import { VisitorsChart } from '@/admin/components/VisitorsChart'
import { Badge } from '@/admin/components/ui/badge'
import { formatDate, formatNum } from '@/admin/lib/date'

export function DashboardPage() {
  const { data, isLoading, isError, error } = useDashboard()

  if (isLoading) return <div className="p-8 text-muted-foreground">جاري التحميل...</div>
  if (isError) {
    if (axios.isAxiosError(error) && error.response?.status === 403) {
      return (
        <div className="p-8 text-yellow-300 bg-[#111827] rounded-xl">
          <h2 className="text-lg font-semibold mb-2">غير مصرح</h2>
          <p>الوصول إلى إحصائيات لوحة التحكم محصور بمشرفي النظام.</p>
          <p>يرجى تسجيل الدخول باستخدام حساب مشرف أو التحقق من أذونات المستخدم.</p>
        </div>
      )
    }

    return (
      <div className="p-8 text-red-400">
        حدث خطأ أثناء تحميل لوحة التحكم: {error?.message ?? 'فشل الطلب'}
      </div>
    )
  }

  if (!data)
    return <div className="p-8 text-muted-foreground">لا توجد بيانات متاحة.</div>

  const { counts, monthlyStats, topArticles } = data
  const { totalArticles, totalCategories, totalUsers, totalViews, published, draft } = counts
  const currentMonth = monthlyStats.at(-1)

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="إجمالي المقالات"
          value={totalArticles}
          icon="fa-newspaper-o"
          color="bg-brand"
        />
        <StatCard label="التصنيفات" value={totalCategories} icon="fa-tags" color="bg-blue-500" />
        <StatCard label="المستخدمون" value={totalUsers} icon="fa-users" color="bg-purple-500" />
        <StatCard
          label="إجمالي الزيارات"
          value={formatNum(totalViews)}
          icon="fa-eye"
          color="bg-green-500"
        />
      </div>

      {/* Status bar */}
      <div className="bg-card rounded-xl border border-border shadow-sm px-6 py-5">
        <h2 className="font-bold text-foreground text-sm mb-4">حالة المقالات</h2>
        <div className="space-y-3">
          {[
            {
              label: 'منشور',
              count: published,
              color: 'bg-green-500',
              text: 'text-green-400',
              bg: 'bg-green-500/15',
            },
            {
              label: 'مسودة',
              count: draft,
              color: 'bg-muted-foreground',
              text: 'text-muted-foreground',
              bg: 'bg-accent',
            },
          ].map(({ label, count, color, text, bg }) => (
            <div key={label} className="flex items-center gap-4">
              <span className={`text-xs font-semibold w-28 shrink-0 ${text}`}>{label}</span>
              <div className="flex-1 h-2.5 rounded-full bg-accent overflow-hidden">
                <div
                  className={`h-full rounded-full ${color} transition-all duration-500`}
                  style={{ width: totalArticles ? `${(count / totalArticles) * 100}%` : '0%' }}
                />
              </div>
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-full ${bg} ${text} min-w-[2rem] text-center`}
              >
                {count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Chart */}
      <VisitorsChart data={monthlyStats} />

      {/* Tables row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top articles by views */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="font-bold text-foreground text-sm">الأكثر زيارةً</h2>
            <a href="/articles" className="text-brand text-xs font-semibold hover:underline">
              عرض الكل
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-accent text-muted-foreground text-xs">
                <tr>
                  <th className="text-right px-5 py-2.5 font-semibold">المقال</th>
                  <th className="text-right px-5 py-2.5 font-semibold">التصنيف</th>
                  <th className="text-right px-5 py-2.5 font-semibold">التاريخ</th>
                  <th className="text-right px-5 py-2.5 font-semibold">الزيارات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {topArticles.map((a) => (
                  <tr key={a._id} className="hover:bg-accent transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        {a.featuredImage ? (
                          <img
                            src={`${import.meta.env.VITE_API_URL}/${a.featuredImage}`}
                            alt=""
                            className="w-10 h-8 rounded-lg object-cover shrink-0 bg-accent"
                          />
                        ) : (
                          <div className="w-10 h-8 rounded-lg bg-accent shrink-0" />
                        )}
                        <span className="font-medium text-foreground line-clamp-1 max-w-[200px]">
                          {a.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      {a.category ? <Badge>{a.category.name}</Badge> : '—'}
                    </td>
                    <td className="px-5 py-3 text-muted-foreground whitespace-nowrap text-xs">
                      {formatDate(a.createdAt)}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-accent overflow-hidden">
                          <div
                            className="h-full bg-brand rounded-full"
                            style={{
                              width: topArticles[0]?.views
                                ? `${Math.round((a.views / topArticles[0].views) * 100)}%`
                                : '0%',
                            }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-foreground">
                          {formatNum(a.views)}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Monthly summary */}
        <div className="bg-card rounded-xl border border-border shadow-sm">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="font-bold text-foreground text-sm">ملخص الشهر الحالي</h2>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-brand/10 rounded-lg p-4 text-center">
                <div className="text-2xl font-extrabold text-brand">
                  {formatNum(currentMonth?.visitors ?? 0)}
                </div>
                <div className="text-xs text-muted-foreground mt-1">زيارة</div>
              </div>
              <div className="bg-indigo-500/15 rounded-lg p-4 text-center">
                <div className="text-2xl font-extrabold text-indigo-400">
                  {currentMonth?.articles ?? 0}
                </div>
                <div className="text-xs text-muted-foreground mt-1">مقال</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
