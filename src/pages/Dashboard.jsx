import { useOutletContext } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import {
  FileText, ScanText, ShieldCheck, Sparkles, Mail, Globe,
  Linkedin, MessageSquare, Briefcase, BarChart3, Clock, ArrowRight
} from 'lucide-react'
import FeatureCard from '../components/ui/FeatureCard'
import StatCard from '../components/ui/StatCard'
import ActivityItem from '../components/ui/ActivityItem'

const FEATURES = [
  { icon: FileText,      title: 'Resume Builder',      description: 'Create professional resumes with AI-powered templates and smart suggestions.', to: '/resume-builder',    color: 'blue' },
  { icon: ScanText,      title: 'Resume Parser',       description: 'Extract and organize data from any resume format instantly.', to: '/resume-parser',     color: 'violet' },
  { icon: ShieldCheck,   title: 'ATS Checker',         description: 'Ensure your resume passes Applicant Tracking System filters.', to: '/ats-checker',      color: 'emerald' },
  { icon: Sparkles,      title: 'Resume Optimizer',    description: 'AI rewrites and enhances every section of your resume.', to: '/resume-optimizer',  color: 'blue' },
  { icon: Mail,          title: 'Cover Letter',        description: 'Generate compelling, tailored cover letters in seconds.', to: '/cover-letter',     color: 'violet' },
  { icon: Globe,         title: 'Portfolio Generator', description: 'Build a stunning personal portfolio website automatically.', to: '/portfolio',         color: 'emerald' },
  { icon: Linkedin,      title: 'LinkedIn Optimizer',  description: 'Optimize your LinkedIn profile for maximum discoverability.', to: '/linkedin-optimizer',color: 'blue' },
  { icon: MessageSquare, title: 'Interview Prep',      description: 'Practice with AI-generated interview questions and feedback.', to: '/interview-prep',   color: 'violet' },
  { icon: Briefcase,     title: 'Job Tracker',         description: 'Manage and track all your job applications in one place.', to: '/job-tracker',      color: 'emerald' },
  { icon: BarChart3,     title: 'Analytics',           description: 'Gain insights into your job search performance and progress.', to: '/analytics',        color: 'blue' },
]

const RECENT_ACTIVITY = [
  { type: 'resume', title: 'Resume Updated',    subtitle: 'Professional Template — v3',  time: '2h ago' },
  { type: 'ats',    title: 'ATS Check Run',     subtitle: 'Score: 82/100 — Google SWE',  time: '5h ago' },
  { type: 'cover',  title: 'Cover Letter',      subtitle: 'Stripe — Staff Engineer',      time: '1d ago' },
  { type: 'parse',  title: 'Resume Parsed',     subtitle: '28 fields extracted',          time: '2d ago' },
  { type: 'job',    title: 'Application Added', subtitle: 'Meta — Staff Engineer',        time: '3d ago' },
]

export default function Dashboard() {
  const { user } = useOutletContext()

  return (
    <div className="space-y-8">
      <SEOHead
        title="Dashboard"
        description="Your AI-powered career command centre. Build resumes, check ATS scores, track applications, and get AI-driven insights — all in one place."
        path="/"
      />
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-primary text-primary-foreground p-8 sm:p-10">
        {/* Dot pattern overlay */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 text-xs font-medium mb-4">
            <Sparkles size={12} />
            AI-Powered Career Assistant
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            Welcome back, {user?.firstName || 'there'} 👋
          </h1>
          <p className="text-primary-foreground/70 text-sm sm:text-base max-w-lg mb-6">
            Your AI career companion is ready. Build, optimize, and track your journey to the perfect job.
          </p>
          <a href="/resume-builder"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-foreground text-primary text-sm font-semibold hover:opacity-90 transition-opacity">
            Create New Resume
            <ArrowRight size={14} />
          </a>
        </div>
      </div>

      {/* Core Features Grid */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Core Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {FEATURES.map(f => (
            <FeatureCard key={f.to} {...f} />
          ))}
        </div>
      </section>

      {/* Progress Stats */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Your Progress</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={FileText}    value="0"  label="Resumes Created" />
          <StatCard icon={ScanText}    value="0"  label="Files Parsed" />
          <StatCard icon={ShieldCheck} value="0"  label="ATS Checks" />
          <StatCard icon={BarChart3}   value="—"  label="Avg ATS Score" subtitle="No checks yet" />
        </div>
      </section>

      {/* Bottom Row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock size={16} className="text-muted-foreground" />
            <h2 className="text-base font-semibold">Recent Activity</h2>
          </div>
          <div>
            {RECENT_ACTIVITY.map((a, i) => (
              <ActivityItem key={i} {...a} />
            ))}
          </div>
        </div>

        {/* AI Tip */}
        <div className="glass rounded-2xl p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center">
              <Sparkles size={14} className="text-amber-500" />
            </div>
            <h2 className="text-base font-semibold">AI Tip</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed flex-1">
            <strong className="text-foreground">Boost your ATS score</strong> by including keywords directly from the job description. 
            Most ATS systems scan for exact keyword matches — even small differences like "JavaScript" vs "JS" can matter.
          </p>
          <a href="/ats-checker" className="mt-4 inline-flex items-center gap-1 text-sm font-medium hover:opacity-70 transition-opacity">
            Check your resume <ArrowRight size={12} />
          </a>
        </div>
      </section>
    </div>
  )
}
