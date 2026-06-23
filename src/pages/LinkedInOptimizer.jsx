import { Linkedin, Sparkles, Save } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'
import PageHeader from '../components/ui/PageHeader'

const FIELDS = [
  { label: 'Headline',    rows: 1, placeholder: 'e.g. Senior Software Engineer | Open to Work' },
  { label: 'About',       rows: 4, placeholder: 'Your professional summary…' },
  { label: 'Experience',  rows: 3, placeholder: 'Key roles and achievements…' },
  { label: 'Skills',      rows: 1, placeholder: 'e.g. React, TypeScript, Node.js…' },
  { label: 'Featured',    rows: 2, placeholder: 'Links to articles, projects, media…' },
  { label: 'Keywords',    rows: 1, placeholder: 'e.g. AI, Machine Learning, Cloud…' },
]

function SkeletonLine({ width = 'w-full' }) {
  return <div className={`h-2 rounded-full bg-primary/10 ${width}`} />
}

export default function LinkedInOptimizer() {
  return (
    <div className="space-y-6">
      <SEOHead
        title="LinkedIn Profile Optimizer"
        description="Optimise your LinkedIn profile with AI-powered suggestions. Improve your headline, summary, and experience sections to boost recruiter discoverability."
        path="/linkedin-optimizer"
      />
      <PageHeader
        icon={Linkedin}
        title="LinkedIn Optimizer"
        description="Optimize every section of your LinkedIn profile to maximize recruiter visibility and opportunities."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left — Form */}
        <div className="glass rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Profile Sections</h3>
            <button className="btn-ghost text-xs gap-1">
              <Sparkles size={12} /> AI Optimize All
            </button>
          </div>

          {FIELDS.map(f => (
            <div key={f.label}>
              <div className="flex items-center justify-between mb-1.5">
                <label className="form-label mb-0">{f.label}</label>
                <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">AI Suggest</button>
              </div>
              {f.rows === 1 ? (
                <input type="text" className="form-input" placeholder={f.placeholder} readOnly />
              ) : (
                <textarea
                  className="form-textarea"
                  rows={f.rows}
                  placeholder={f.placeholder}
                  readOnly
                />
              )}
            </div>
          ))}

          <button className="btn-primary w-full">
            <Save size={14} /> Save &amp; Optimize Profile
          </button>
        </div>

        {/* Right — Profile Preview */}
        <div className="space-y-4">
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold mb-4">Profile Preview</h3>

            {/* Mock Profile */}
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold shrink-0">U</div>
                <div className="space-y-2 pt-1">
                  <SkeletonLine width="w-32" />
                  <SkeletonLine width="w-44" />
                  <SkeletonLine width="w-24" />
                </div>
              </div>

              {/* About */}
              <div className="pt-3 border-t border-border/40">
                <p className="text-xs font-semibold mb-2">About</p>
                <div className="space-y-1.5">
                  <SkeletonLine /><SkeletonLine width="w-5/6" /><SkeletonLine width="w-4/5" />
                </div>
              </div>

              {/* Skills */}
              <div className="pt-3 border-t border-border/40">
                <p className="text-xs font-semibold mb-2">Skills</p>
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className={`h-6 rounded-full bg-primary/10 ${['w-16','w-20','w-14','w-18','w-12','w-16'][i]}`} />
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="pt-3 border-t border-border/40">
                <p className="text-xs font-semibold mb-2">Experience</p>
                <div className="space-y-1.5">
                  <SkeletonLine width="w-40" /><SkeletonLine width="w-32" /><SkeletonLine /><SkeletonLine width="w-4/5" />
                </div>
              </div>
            </div>
          </div>

          {/* Discoverability Score */}
          <div className="glass rounded-2xl p-5 bg-primary/5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles size={14} />
                <p className="text-sm font-semibold">Discoverability Score</p>
              </div>
              <span className="text-2xl font-bold">—</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Fill in your profile sections and click "Save &amp; Optimize" to calculate your LinkedIn discoverability score.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
