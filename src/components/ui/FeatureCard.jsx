import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const colorMap = {
  blue:    { icon: 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400',   glow: 'feature-glow-blue' },
  violet:  { icon: 'bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400', glow: 'feature-glow-violet' },
  emerald: { icon: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400', glow: 'feature-glow-emerald' },
}

export default function FeatureCard({ icon: Icon, title, description, to, color = 'blue' }) {
  const { icon: iconClass, glow } = colorMap[color] || colorMap.blue

  return (
    <Link
      to={to}
      className={`
        glass rounded-2xl p-6 block relative group
        transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5
        ${glow}
      `}
    >
      {/* Arrow */}
      <ArrowUpRight
        size={16}
        className="absolute top-4 right-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-150"
      />

      {/* Icon */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${iconClass}`}>
        <Icon size={22} strokeWidth={2} />
      </div>

      <h3 className="text-base font-semibold mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </Link>
  )
}
