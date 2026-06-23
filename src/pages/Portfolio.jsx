import { Globe, Rocket, Check } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'
import PageHeader from '../components/ui/PageHeader'

const TEMPLATES = [
  { name: 'Developer',  tag: 'Popular' },
  { name: 'Designer',   tag: null },
  { name: 'Minimal',    tag: null },
  { name: 'Creative',   tag: null },
]

const SECTIONS = ['Home', 'About', 'Projects', 'Experience', 'Skills', 'Education', 'Contact']

export default function Portfolio() {
  return (
    <div className="space-y-6">
      <SEOHead
        title="Portfolio Generator"
        description="Build a stunning personal portfolio website automatically from your resume data. Showcase projects, skills, and experience to stand out to recruiters."
        path="/portfolio"
      />
      <PageHeader
        icon={Globe}
        title="Portfolio Generator"
        description="Build a stunning, SEO-optimized personal portfolio website in minutes — no coding required."
        actions={
          <button className="btn-primary">
            <Rocket size={14} /> Generate
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — Templates + Sections */}
        <div className="lg:col-span-2 space-y-5">
          {/* Template Grid */}
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold mb-4">Choose Template</h3>
            <div className="grid grid-cols-2 gap-4">
              {TEMPLATES.map((t, i) => (
                <div
                  key={t.name}
                  className={`rounded-xl overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-lg ${
                    i === 0 ? 'ring-2 ring-primary' : 'glass'
                  }`}
                >
                  <div className="h-28 bg-gradient-to-br from-muted/60 to-muted/40 flex items-center justify-center relative">
                    <Globe size={22} className="text-foreground/20" />
                    {t.tag && (
                      <span className="absolute top-2 right-2 pill bg-primary text-primary-foreground text-[10px]">
                        {t.tag}
                      </span>
                    )}
                    {i === 0 && (
                      <span className="absolute top-2 left-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <Check size={10} className="text-primary-foreground" />
                      </span>
                    )}
                  </div>
                  <div className="px-3 py-2">
                    <p className="text-sm font-medium">{t.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Included Sections */}
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold mb-4">Included Sections</h3>
            <div className="flex flex-wrap gap-2">
              {SECTIONS.map(s => (
                <span key={s} className="pill bg-primary/10 text-foreground text-xs px-3 py-1.5 cursor-pointer hover:bg-primary/20 transition-colors">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right — Live Preview */}
        <div className="lg:sticky lg:top-24">
          <div className="glass rounded-2xl p-4">
            <h3 className="text-sm font-semibold mb-3">Live Preview</h3>

            {/* Mock Browser */}
            <div className="rounded-xl border border-border/50 overflow-hidden bg-muted/20">
              {/* Browser Chrome */}
              <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border/40 bg-muted/30">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" />
                <div className="ml-2 flex-1 h-4 rounded bg-muted/50" />
              </div>
              {/* Mock Content */}
              <div className="p-4 space-y-3">
                {/* Hero area */}
                <div className="space-y-2 pb-3 border-b border-border/30">
                  <div className="w-3/4 h-3 rounded-full bg-primary/20" />
                  <div className="w-1/2 h-2 rounded-full bg-primary/10" />
                  <div className="w-20 h-5 rounded bg-primary/20 mt-2" />
                </div>
                {/* About section */}
                <div className="space-y-1.5">
                  <div className="w-1/4 h-2 rounded-full bg-primary/15" />
                  <div className="w-full h-1.5 rounded-full bg-primary/8" />
                  <div className="w-5/6 h-1.5 rounded-full bg-primary/8" />
                  <div className="w-4/5 h-1.5 rounded-full bg-primary/8" />
                </div>
                {/* Project cards */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {[1,2].map(n => (
                    <div key={n} className="rounded-lg bg-muted/30 p-2 space-y-1">
                      <div className="w-full h-8 rounded bg-primary/10" />
                      <div className="w-3/4 h-1.5 rounded-full bg-primary/10" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mt-3 text-center">
              ✨ SEO-friendly &amp; fully responsive
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
