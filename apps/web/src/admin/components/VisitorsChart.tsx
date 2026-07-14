import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

type MonthStat = { month: string; visitors: number; articles: number }

function formatNum(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)
}

interface VisitorsChartProps {
  data: MonthStat[]
}

export function VisitorsChart({ data }: VisitorsChartProps) {
  return (
    <div className="bg-card rounded-xl border border-border shadow-sm p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-foreground text-sm">الزيارات الشهرية</h2>
        <span className="text-xs text-muted-foreground">{new Date().getFullYear()}</span>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatNum}
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(value) => formatNum(Number((value as number | string | undefined) ?? 0))}
            labelFormatter={(name) => (name === 'visitors' ? 'زيارة' : 'مقال')}
            contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 13 }}
          />
          <Legend
            formatter={(value) => (value === 'visitors' ? 'الزيارات' : 'المقالات')}
            wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
          />
          <Bar dataKey="visitors" fill="#f5c518" radius={[4, 4, 0, 0]} />
          <Bar dataKey="articles" fill="#6366f1" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
