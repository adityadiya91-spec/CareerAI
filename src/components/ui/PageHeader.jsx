export default function PageHeader({ title, description, icon: Icon, iconColor = 'bg-primary/10 text-primary', actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
      <div className="flex items-start gap-4">
        {Icon && (
          <div className={`flex items-center justify-center w-11 h-11 rounded-xl shrink-0 ${iconColor}`}>
            <Icon size={22} strokeWidth={2} />
          </div>
        )}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h1>
          {description && (
            <p className="mt-1 text-sm text-muted-foreground max-w-xl">{description}</p>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex items-center gap-2 shrink-0">
          {actions}
        </div>
      )}
    </div>
  )
}
