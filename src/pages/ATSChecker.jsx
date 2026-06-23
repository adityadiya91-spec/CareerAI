import { ShieldCheck, UploadCloud, Info, Sparkles } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'
import PageHeader from '../components/ui/PageHeader'

const ATS_CHECKS = [
  { label: 'Keyword Match',         desc: 'Job description keyword alignment' },
  { label: 'Format Compatibility',  desc: 'Standard ATS-readable formatting' },
  { label: 'Section Completeness',  desc: 'All required sections present' },
  { label: 'Contact Info',          desc: 'Name, email, phone detected' },
  { label: 'File Format',           desc: 'Compatible document format' },
]

export default function ATSChecker() {
  return (
    <div className="space-y-6">
      <SEOHead
        title="ATS Checker"
        description="Scan your resume against Applicant Tracking Systems. Identify keyword gaps, formatting issues, and get an ATS compatibility score before you apply."
        path="/ats-checker"
      />
      <PageHeader
        icon={ShieldCheck}
        iconColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400"
        title="ATS Compatibility Checker"
        description="Analyze your resume against Applicant Tracking Systems and get a detailed compatibility report."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left — Upload + Job Description */}
        <div className="lg:col-span-3 space-y-4">
          {/* Upload Zone */}
          <div className="glass rounded-2xl border-2 border-dashed border-emerald-300/40 p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center mb-4">
              <UploadCloud size={28} className="text-emerald-600 dark:text-emerald-400" strokeWidth={1.5} />
            </div>
            <h3 className="text-base font-semibold mb-1.5">Upload your resume</h3>
            <p className="text-sm text-muted-foreground mb-5">PDF or DOCX — up to 5 MB</p>
            <button className="btn-primary">
              <UploadCloud size={14} /> Choose File
            </button>
          </div>

          {/* Job Description */}
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold">Job Description <span className="text-muted-foreground font-normal">(Optional)</span></h3>
              <button className="btn-ghost text-xs gap-1">
                <Sparkles size={12} /> AI Match
              </button>
            </div>
            <textarea
              className="form-textarea w-full h-32 text-sm"
              placeholder="Paste the job description here for keyword matching and ATS optimization…"
              readOnly
            />
            <button className="btn-primary w-full mt-3">
              <ShieldCheck size={14} /> Run ATS Check
            </button>
          </div>
        </div>

        {/* Right — Results */}
        <div className="lg:col-span-2">
          <div className="glass rounded-2xl p-5 sticky top-24">
            <h3 className="text-sm font-semibold mb-5">Results</h3>

            {/* Score Circle */}
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 rounded-full border-4 border-border/40 flex items-center justify-center mb-2">
                <span className="text-3xl font-bold text-muted-foreground">—</span>
              </div>
              <p className="text-xs text-muted-foreground">ATS Compatibility Score</p>
            </div>

            {/* Check Items */}
            <div className="space-y-3">
              {ATS_CHECKS.map(c => (
                <div key={c.label} className="flex items-start gap-2.5">
                  <Info size={14} className="text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">{c.label}</p>
                    <p className="text-xs text-muted-foreground">{c.desc}</p>
                  </div>
                  <span className="ml-auto pill bg-muted text-muted-foreground text-[10px] shrink-0">
                    Pending
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
