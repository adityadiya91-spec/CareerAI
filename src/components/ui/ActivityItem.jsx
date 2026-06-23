import { FileText, ScanText, ShieldCheck, Sparkles, Mail, Briefcase } from 'lucide-react'

const TYPE_MAP = {
  resume:    { icon: FileText,    color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400' },
  parse:     { icon: ScanText,    color: 'bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400' },
  ats:       { icon: ShieldCheck, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400' },
  optimize:  { icon: Sparkles,    color: 'bg-amber-50 text-amber-500 dark:bg-amber-950/40 dark:text-amber-400' },
  cover:     { icon: Mail,        color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400' },
  job:       { icon: Briefcase,   color: 'bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400' },
}

export default function ActivityItem({ type = 'resume', title, subtitle, time }) {
  const { icon: Icon, color } = TYPE_MAP[type] || TYPE_MAP.resume

  return (
    <div className="flex items-center gap-3 py-3 border-b border-border/40 last:border-0">
      <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center ${color}`}>
        <Icon size={14} strokeWidth={2} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{title}</p>
        {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
      </div>
      <span className="text-xs text-muted-foreground shrink-0">{time}</span>
    </div>
  )
}
