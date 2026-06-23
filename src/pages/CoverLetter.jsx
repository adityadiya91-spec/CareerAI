import { Mail, Copy, Download } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'
import PageHeader from '../components/ui/PageHeader'

const TONES = ['Professional', 'Friendly', 'Confident', 'Concise', 'Creative']

function SkeletonLines({ count = 5 }) {
  const widths = ['w-full', 'w-11/12', 'w-4/5', 'w-full', 'w-3/4', 'w-5/6']
  return (
    <div className="space-y-2">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`h-2.5 rounded-full bg-primary/10 ${widths[i % widths.length]}`} />
      ))}
    </div>
  )
}

export default function CoverLetter() {
  return (
    <div className="space-y-6">
      <SEOHead
        title="Cover Letter Generator"
        description="Generate compelling, personalised cover letters in seconds. Choose a tone, enter the role, and let AI craft the perfect introduction for your application."
        path="/cover-letter"
      />
      <PageHeader
        icon={Mail}
        title="Cover Letter Generator"
        description="Generate personalized, compelling cover letters tailored to any job in seconds."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left — Form */}
        <div className="glass rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-semibold">Cover Letter Details</h3>

          <div>
            <label className="form-label">Select Resume</label>
            <select className="form-input">
              <option>-- Choose a resume --</option>
              <option>Professional Resume v3</option>
              <option>Software Engineer Resume</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Company Name</label>
              <input type="text" className="form-input" placeholder="e.g. Google" readOnly />
            </div>
            <div>
              <label className="form-label">Position</label>
              <input type="text" className="form-input" placeholder="e.g. SWE L5" readOnly />
            </div>
          </div>

          <div>
            <label className="form-label">Job Description</label>
            <textarea className="form-textarea h-28" placeholder="Paste the job description here…" readOnly />
          </div>

          <div>
            <label className="form-label">Tone</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {TONES.map((tone, i) => (
                <button
                  key={tone}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                    i === 0
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-accent/50 text-muted-foreground hover:bg-accent'
                  }`}
                >
                  {tone}
                </button>
              ))}
            </div>
          </div>

          <button className="btn-primary w-full">
            <Mail size={14} /> Generate Cover Letter
          </button>
        </div>

        {/* Right — Preview */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold">Preview</h3>
            <div className="flex items-center gap-2">
              <button className="btn-ghost text-xs"><Copy size={12} /> Copy</button>
              <button className="btn-ghost text-xs"><Download size={12} /> PDF</button>
            </div>
          </div>

          <div className="space-y-5 text-sm">
            {/* Date + Header skeleton */}
            <div className="w-24 h-2.5 rounded-full bg-primary/10" />
            <div className="space-y-1.5">
              <div className="w-36 h-2.5 rounded-full bg-primary/10" />
              <div className="w-44 h-2.5 rounded-full bg-primary/10" />
              <div className="w-28 h-2.5 rounded-full bg-primary/10" />
            </div>

            {/* Greeting */}
            <div className="w-40 h-2.5 rounded-full bg-primary/10" />

            {/* Body paragraphs */}
            {[5, 4, 5, 3].map((n, i) => (
              <div key={i}><SkeletonLines count={n} /></div>
            ))}

            {/* Closing */}
            <div className="space-y-1.5">
              <div className="w-24 h-2.5 rounded-full bg-primary/10" />
              <div className="w-20 h-2.5 rounded-full bg-primary/10 mt-3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
