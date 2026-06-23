import { MessageSquare, Code, Users, Brain, Building2, Play } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'
import PageHeader from '../components/ui/PageHeader'

const DIFFICULTIES = ['Easy', 'Medium', 'Hard']

const CATEGORIES = [
  { icon: Code,          label: 'Technical',       count: 50, color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400' },
  { icon: Users,         label: 'HR',              count: 30, color: 'bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400' },
  { icon: MessageSquare, label: 'Behavioral',      count: 40, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400' },
  { icon: Code,          label: 'Coding',          count: 60, color: 'bg-amber-50 text-amber-500 dark:bg-amber-950/40 dark:text-amber-400' },
  { icon: Building2,     label: 'Company Specific',count: 25, color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400' },
  { icon: Brain,         label: 'AI Evaluation',   count: 0,  color: 'bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400' },
]

export default function InterviewPrep() {
  return (
    <div className="space-y-6">
      <SEOHead
        title="Interview Prep"
        description="Ace your next interview with AI-generated practice questions. Choose difficulty and category — behavioural, technical, system design, and more."
        path="/interview-prep"
      />
      <PageHeader
        icon={MessageSquare}
        title="Interview Preparation"
        description="Practice with AI-powered questions, get instant feedback, and build confidence for any interview."
      />

      {/* Difficulty Selector */}
      <div className="glass rounded-2xl p-4">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Difficulty Level</p>
        <div className="flex items-center gap-2">
          {DIFFICULTIES.map(d => (
            <button
              key={d}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                d === 'Medium'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-accent/50 text-muted-foreground hover:bg-accent'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Question Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map(cat => (
            <div
              key={cat.label}
              className="glass rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cat.color}`}>
                  <cat.icon size={18} strokeWidth={2} />
                </div>
                <span className="pill bg-primary/10 text-foreground text-[11px]">
                  {cat.count > 0 ? `${cat.count} Qs` : 'Coming soon'}
                </span>
              </div>
              <h3 className="text-sm font-semibold">{cat.label}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Practice Session */}
      <div className="glass rounded-2xl p-8 flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mb-4">
          <Brain size={26} className="text-muted-foreground" strokeWidth={1.5} />
        </div>
        <h3 className="text-base font-semibold mb-1.5">Ready to practice?</h3>
        <p className="text-sm text-muted-foreground mb-5 max-w-sm">
          Select a category above and start an AI-powered mock interview session with real-time evaluation.
        </p>
        <button className="btn-primary">
          <Play size={14} /> Start Practice Session
        </button>
      </div>
    </div>
  )
}
