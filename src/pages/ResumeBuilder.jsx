import { FileText, Sparkles, Eye, Download } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'
import PageHeader from '../components/ui/PageHeader'

const TEMPLATES = [
  { name: 'Professional', popular: true,  gradient: 'from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800' },
  { name: 'Modern',       popular: false, gradient: 'from-zinc-200 to-zinc-300 dark:from-zinc-700 dark:to-zinc-800' },
  { name: 'Minimal',      popular: false, gradient: 'from-neutral-200 to-neutral-300 dark:from-neutral-700 dark:to-neutral-800' },
  { name: 'Creative',     popular: false, gradient: 'from-stone-200 to-stone-300 dark:from-stone-700 dark:to-stone-800' },
]

const SECTIONS = ['Personal Info 👤', 'Summary 📝', 'Experience 💼', 'Education 🎓', 'Skills ⚡', 'Projects 🚀']

export default function ResumeBuilder() {
  return (
    <div className="space-y-6">
      <SEOHead
        title="Resume Builder"
        description="Create a professional, ATS-optimised resume in minutes using AI-powered templates and smart section suggestions."
        path="/resume-builder"
      />
      <PageHeader
        icon={FileText}
        title="Resume Builder"
        description="Create professional, ATS-optimized resumes with AI assistance and premium templates."
        actions={
          <>
            <button className="btn-outline"><Eye size={14} /> Preview</button>
            <button className="btn-primary"><Download size={14} /> Save</button>
          </>
        }
      />

      {/* Template Selection */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Choose Template</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {TEMPLATES.map((t, i) => (
            <div
              key={t.name}
              className={`glass rounded-xl overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 ${i === 0 ? 'ring-2 ring-primary' : ''}`}
            >
              <div className={`h-36 bg-gradient-to-br ${t.gradient} flex items-center justify-center relative`}>
                <FileText size={28} className="text-foreground/20" />
                {t.popular && (
                  <span className="absolute top-2 right-2 pill bg-primary text-primary-foreground text-[10px]">
                    Popular
                  </span>
                )}
              </div>
              <div className="px-3 py-2">
                <p className="text-sm font-medium">{t.name}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sections List */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-4">Resume Sections</h3>
          <div className="space-y-1">
            {SECTIONS.map((sec, i) => (
              <div
                key={sec}
                className={`px-3 py-2.5 rounded-lg text-sm cursor-pointer transition-all duration-150 ${
                  i === 0 ? 'bg-primary text-primary-foreground font-medium' : 'hover:bg-accent/50 text-muted-foreground'
                }`}
              >
                {sec}
              </div>
            ))}
          </div>
          <button className="btn-outline w-full mt-4 text-xs">+ Add Section</button>
        </div>

        {/* Form Editor */}
        <div className="lg:col-span-2 glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold">Personal Information</h3>
            <button className="btn-ghost text-xs gap-1">
              <Sparkles size={12} /> AI Suggest
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {[
              { label: 'Full Name',  placeholder: 'e.g. Aditya Pandey' },
              { label: 'Job Title',  placeholder: 'e.g. Software Engineer' },
              { label: 'Email',      placeholder: 'you@example.com' },
              { label: 'Phone',      placeholder: '+91 98765 43210' },
            ].map(f => (
              <div key={f.label}>
                <label className="form-label">{f.label}</label>
                <div className="form-input bg-accent/30 text-muted-foreground cursor-not-allowed select-none">
                  {f.placeholder}
                </div>
              </div>
            ))}

            <div className="sm:col-span-2">
              <label className="form-label">Professional Summary</label>
              <div className="form-input bg-accent/30 text-muted-foreground h-20 cursor-not-allowed select-none flex items-start pt-2">
                Describe your professional background and key achievements…
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-border/50">
            <button className="btn-primary"><Download size={14} /> Export PDF</button>
            <button className="btn-outline"><Eye size={14} /> Change Template</button>
          </div>
        </div>
      </div>
    </div>
  )
}
