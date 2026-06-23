import { Sparkles, UploadCloud } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'
import PageHeader from '../components/ui/PageHeader'

const OPTIONS = [
  { label: 'Better Bullet Points',     checked: true  },
  { label: 'Action Verbs',             checked: true  },
  { label: 'Professional Language',    checked: true  },
  { label: 'Keyword Optimization',     checked: false },
  { label: 'Project Enhancement',      checked: false },
  { label: 'Achievement Enhancement',  checked: false },
  { label: 'Grammar Correction',       checked: false },
]

function SkeletonLines({ count = 5, variant = 'muted' }) {
  const widths = ['w-full', 'w-4/5', 'w-11/12', 'w-3/4', 'w-5/6']
  return (
    <div className="space-y-2">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`h-2.5 rounded-full ${variant === 'muted' ? 'bg-primary/10' : 'bg-primary/20'} ${widths[i % widths.length]}`}
        />
      ))}
    </div>
  )
}

export default function ResumeOptimizer() {
  return (
    <div className="space-y-6">
      <SEOHead
        title="Resume Optimizer"
        description="Let AI rewrite and enhance every section of your resume. Improve clarity, impact, and keyword density to maximise recruiter and ATS appeal."
        path="/resume-optimizer"
      />
      <PageHeader
        icon={Sparkles}
        title="Resume Optimizer"
        description="Let AI enhance every section of your resume — better language, stronger impact, higher ATS scores."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left — Upload + Options */}
        <div className="space-y-4">
          {/* Upload */}
          <div className="glass rounded-2xl border-2 border-dashed border-border/50 p-7 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mb-4">
              <UploadCloud size={26} strokeWidth={1.5} />
            </div>
            <p className="text-sm font-semibold mb-1">Upload resume to optimize</p>
            <p className="text-xs text-muted-foreground mb-4">PDF or DOCX — up to 5 MB</p>
            <button className="btn-primary text-xs"><UploadCloud size={13} /> Choose File</button>
          </div>

          {/* Options */}
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold mb-4">Optimization Options</h3>
            <div className="space-y-3">
              {OPTIONS.map(opt => (
                <label key={opt.label} className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                    opt.checked ? 'bg-primary border-primary' : 'border-border'
                  }`}>
                    {opt.checked && (
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3L3 5L7 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground"/>
                      </svg>
                    )}
                  </div>
                  <span className="text-sm group-hover:text-foreground transition-colors text-muted-foreground">{opt.label}</span>
                </label>
              ))}
            </div>
            <button className="btn-primary w-full mt-5">
              <Sparkles size={14} /> Optimize Resume
            </button>
          </div>
        </div>

        {/* Right — Before/After */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold mb-4">Before / After Comparison</h3>
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Before</p>
              <div className="space-y-3">
                {[4, 3, 5, 4].map((n, i) => (
                  <div key={i} className="p-3 rounded-lg bg-muted/30 border border-border/30">
                    <SkeletonLines count={n} variant="muted" />
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider mb-3">After</p>
              <div className="space-y-3">
                {[4, 3, 5, 4].map((n, i) => (
                  <div key={i} className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <SkeletonLines count={n} variant="primary" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Suggestion */}
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={13} className="text-primary" />
              <p className="text-xs font-semibold">AI Suggestion</p>
            </div>
            <p className="text-xs text-muted-foreground">
              Upload your resume to receive personalized optimization suggestions and see improvements side-by-side.
            </p>
          </div>

          <button className="btn-outline w-full text-sm">Apply All Suggestions</button>
        </div>
      </div>
    </div>
  )
}
