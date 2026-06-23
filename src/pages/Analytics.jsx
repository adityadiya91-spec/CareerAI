import { BarChart3, Briefcase, TrendingUp, MessageSquare, Star } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'
import PageHeader from '../components/ui/PageHeader'
import StatCard from '../components/ui/StatCard'

const PERIODS = ['Weekly', 'Monthly', 'Yearly']

const MONTHS = ['J','F','M','A','M','J','J','A','S','O','N','D']

// Mock bar data [0-100]
const APP_DATA = [20, 35, 28, 50, 45, 62, 55, 70, 48, 65, 72, 80]
const ATS_DATA = [60, 65, 58, 70, 68, 75, 72, 78, 74, 80, 77, 82]

const SKILLS = [
  { name: 'React',          pct: 90 },
  { name: 'TypeScript',     pct: 85 },
  { name: 'Node.js',        pct: 75 },
  { name: 'System Design',  pct: 60 },
  { name: 'Python',         pct: 50 },
]

function BarChart({ data, color = 'bg-primary/30' }) {
  const max = Math.max(...data)
  return (
    <div className="flex items-end gap-1 h-28">
      {data.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div
            className={`w-full rounded-t ${color} transition-all duration-500`}
            style={{ height: `${(v / max) * 100}%` }}
          />
          <span className="text-[8px] text-muted-foreground">{MONTHS[i]}</span>
        </div>
      ))}
    </div>
  )
}

export default function Analytics() {
  return (
    <div className="space-y-6">
      <SEOHead
        title="Career Analytics"
        description="Visualise your job search performance with monthly application trends, ATS score history, interview rate metrics, and skill progress tracking."
        path="/analytics"
      />
      <PageHeader
        icon={BarChart3}
        title="Analytics"
        description="Gain deep insights into your job search performance and track progress over time."
        actions={
          <div className="flex items-center gap-1 glass rounded-xl p-1">
            {PERIODS.map(p => (
              <button
                key={p}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                  p === 'Monthly'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent/50'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Briefcase}     value="24" label="Applications"   trend={12} />
        <StatCard icon={Star}          value="38%" label="Success Rate"  trend={5}  />
        <StatCard icon={MessageSquare} value="21%" label="Interview Rate" trend={3}  />
        <StatCard icon={TrendingUp}    value="8%"  label="Offer Rate"    trend={-2} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold">Applications Over Time</h3>
          <p className="text-xs text-muted-foreground mb-5">Monthly application volume — 2024</p>
          <BarChart data={APP_DATA} color="bg-primary/20 hover:bg-primary/35" />
        </div>
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold">ATS Score Trend</h3>
          <p className="text-xs text-muted-foreground mb-5">Average ATS score per month — 2024</p>
          <BarChart data={ATS_DATA} color="bg-primary/30 hover:bg-primary/50" />
        </div>
      </div>

      {/* Skill Progress */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-sm font-semibold mb-5">Skill Progress</h3>
        <div className="space-y-4">
          {SKILLS.map(skill => (
            <div key={skill.name}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium">{skill.name}</span>
                <span className="text-xs text-muted-foreground">{skill.pct}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted/30">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-700"
                  style={{ width: `${skill.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
