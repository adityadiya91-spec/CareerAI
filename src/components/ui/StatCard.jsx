import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatCard({ icon: Icon, value, label, subtitle, trend, trendLabel }) {
  const isPositive = trend > 0

  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {Icon && (
            <div className="w-9 h-9 rounded-lg bg-primary/5 flex items-center justify-center mb-3">
              <Icon size={16} className="text-muted-foreground" />
            </div>
          )}
          <p className="text-2xl font-semibold tracking-tight">{value}</p>
          <p className="text-xs text-muted-foreground mt-0.5 uppercase tracking-wide">{label}</p>
          {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
        </div>

        {trend !== undefined && (
          <span className={`
            pill shrink-0 mt-1
            ${isPositive
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
              : 'bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400'}
          `}>
            {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {isPositive ? '+' : ''}{trend}%
          </span>
        )}
      </div>
    </div>
  )
}
