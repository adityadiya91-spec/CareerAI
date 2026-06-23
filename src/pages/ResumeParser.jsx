import { ScanText, Download, Database, Zap, CheckCircle2, AlertCircle } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'
import PageHeader from '../components/ui/PageHeader'
import UploadZone from '../components/ui/UploadZone'

const FEATURE_CARDS = [
  { icon: Database, title: 'Extract Data',   desc: 'Pulls name, contact, skills, experience, and education with high accuracy.' },
  { icon: Zap,      title: 'Smart Parsing',  desc: 'Handles PDFs, DOCX, and scanned documents with AI-powered recognition.' },
  { icon: Download, title: 'Export Ready',   desc: 'Download extracted data as JSON, CSV, or structured text instantly.' },
]

const RECENT_PARSES = [
  { name: 'John_Doe_Resume.pdf',    fields: 28, time: '2 hours ago',  status: 'Parsed' },
  { name: 'CV_Jane_Smith.docx',     fields: 31, time: '5 hours ago',  status: 'Parsed' },
  { name: 'Resume_Unknown.pdf',     fields: 0,  time: '1 day ago',    status: 'Failed' },
]

export default function ResumeParser() {
  return (
    <div className="space-y-6">
      <SEOHead
        title="Resume Parser"
        description="Instantly extract structured data from any resume. Upload a PDF or DOCX and let AI identify skills, experience, and education automatically."
        path="/resume-parser"
      />
      <PageHeader
        icon={ScanText}
        iconColor="bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400"
        title="Resume Parser"
        description="Upload any resume and extract structured data instantly using AI-powered document intelligence."
      />

      <UploadZone
        iconColor="text-violet-500"
        accept=".pdf,.doc,.docx,.txt"
        label="Upload a resume to parse"
      />

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {FEATURE_CARDS.map(f => (
          <div key={f.title} className="glass rounded-2xl p-5">
            <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/40 flex items-center justify-center mb-3">
              <f.icon size={18} className="text-violet-600 dark:text-violet-400" />
            </div>
            <h3 className="text-sm font-semibold mb-1">{f.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Recent Parses */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-sm font-semibold mb-4">Recent Parses</h3>
        <div className="divide-y divide-border/50">
          {RECENT_PARSES.map((p, i) => (
            <div key={i} className="flex items-center gap-3 py-3">
              <div className="w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-950/40 flex items-center justify-center shrink-0">
                <ScanText size={14} className="text-violet-600 dark:text-violet-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{p.name}</p>
                <p className="text-xs text-muted-foreground">
                  {p.fields > 0 ? `${p.fields} fields extracted` : 'Parse failed'} · {p.time}
                </p>
              </div>
              <span className={`pill ${
                p.status === 'Parsed'
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                  : 'bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400'
              }`}>
                {p.status === 'Parsed' ? <CheckCircle2 size={11} /> : <AlertCircle size={11} />}
                {p.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
