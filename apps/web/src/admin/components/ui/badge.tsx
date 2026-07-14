import { cn } from '@/admin/lib/utils'

type BadgeVariant = 'default' | 'success' | 'warning' | 'destructive' | 'outline'

const variants: Record<BadgeVariant, string> = {
  default: 'bg-brand/15 text-brand border-brand/20',
  success: 'bg-green-500/15 text-green-400 border-green-500/30',
  warning: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  destructive: 'bg-destructive/15 text-destructive border-destructive/30',
  outline: 'bg-transparent text-muted-foreground border-border',
}

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center border px-2 py-0.5 rounded-full text-xs font-semibold',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
