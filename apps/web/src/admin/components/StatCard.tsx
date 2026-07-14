interface StatCardProps {
  label: string
  value: number | string
  icon: string
  color: string
}

export function StatCard({ label, value, icon, color }: StatCardProps) {
  return (
    <div className="bg-card rounded-xl border border-border shadow-sm p-5 flex items-center gap-4">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl ${color}`}
      >
        <i className={`fa ${icon}`} />
      </div>
      <div>
        <div className="text-2xl font-extrabold text-foreground leading-tight">{value}</div>
        <div className="text-sm text-muted-foreground">{label}</div>
      </div>
    </div>
  )
}
