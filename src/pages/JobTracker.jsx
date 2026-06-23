import { Briefcase, Plus, Calendar, MoreHorizontal } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'
import PageHeader from '../components/ui/PageHeader'
import StatCard from '../components/ui/StatCard'

const COLUMNS = [
  {
    label: 'Applied',
    dotColor: 'bg-blue-500',
    cards: [
      { company: 'Google',  role: 'Senior Engineer',  date: 'Jun 15' },
      { company: 'Meta',    role: 'Staff Engineer',   date: 'Jun 10' },
      { company: 'Netflix', role: 'Senior SWE',       date: 'Jun 8' },
    ]
  },
  {
    label: 'Interview Scheduled',
    dotColor: 'bg-amber-500',
    cards: [
      { company: 'Amazon', role: 'SDE III', date: 'Jun 20' },
    ]
  },
  {
    label: 'Rejected',
    dotColor: 'bg-red-500',
    cards: [
      { company: 'Netflix', role: 'Senior SWE', date: 'Jun 5' },
    ]
  },
  {
    label: 'Offer',
    dotColor: 'bg-emerald-500',
    cards: [
      { company: 'Stripe', role: 'Staff Engineer', date: 'Jun 18' },
    ]
  },
]

export default function JobTracker() {
  return (
    <div className="space-y-6">
      <SEOHead
        title="Job Tracker"
        description="Track every job application in a visual Kanban board. Move applications through Applied, Interview, Offer, and Rejected stages effortlessly."
        path="/job-tracker"
      />
      <PageHeader
        icon={Briefcase}
        title="Job Tracker"
        description="Manage your job applications in a visual Kanban board — never lose track of opportunities."
        actions={
          <button className="btn-primary">
            <Plus size={14} /> Add Application
          </button>
        }
      />

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Briefcase} value="6" label="Total Applications" />
        <StatCard icon={Calendar}  value="1" label="Interviews" />
        <StatCard icon={Plus}      value="1" label="Offers" />
        <StatCard value="17%" label="Success Rate" trend={3} />
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {COLUMNS.map(col => (
          <div key={col.label} className="kanban-col">
            {/* Column Header */}
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${col.dotColor}`} />
                <span className="text-xs font-semibold uppercase tracking-wide">{col.label}</span>
                <span className="pill bg-muted text-muted-foreground text-[10px]">{col.cards.length}</span>
              </div>
              <button className="btn-ghost p-1">
                <Plus size={13} />
              </button>
            </div>

            {/* Cards */}
            {col.cards.map((card, i) => (
              <div key={i} className="kanban-card">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold">{card.company}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{card.role}</p>
                  </div>
                  <button className="btn-ghost p-0.5 shrink-0 -mt-0.5">
                    <MoreHorizontal size={14} />
                  </button>
                </div>
                <div className="flex items-center gap-1.5 mt-3 text-xs text-muted-foreground">
                  <Calendar size={11} />
                  {card.date}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
