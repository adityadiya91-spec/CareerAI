import { useState } from 'react'
import { LifeBuoy, Mail, MessageCircle, BookOpen, ChevronRight } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'
import PageHeader from '../components/ui/PageHeader'

const CHANNELS = [
  { icon: Mail,          title: 'Email Support',  desc: 'Get a response within 24 hours from our team.',        btn: 'Send Email' },
  { icon: MessageCircle, title: 'Live Chat',       desc: 'Chat with our support team in real-time.',             btn: 'Start Chat' },
  { icon: BookOpen,      title: 'Documentation',  desc: 'Browse our comprehensive guides and tutorials.',       btn: 'View Docs' },
]

const FAQS = [
  {
    q: 'How do I create my first resume?',
    a: 'Navigate to the Resume Builder, choose a template, and fill in your information. Our AI will help optimize each section as you go.'
  },
  {
    q: 'What file formats are supported for upload?',
    a: 'We support PDF, DOCX, DOC, and TXT files. For best results, upload a PDF or DOCX file up to 5 MB in size.'
  },
  {
    q: 'How does the ATS checker work?',
    a: 'Our ATS checker analyzes your resume against common Applicant Tracking System criteria and compares it with your target job description to identify keyword gaps and formatting issues.'
  },
  {
    q: 'Can I export my cover letter as PDF?',
    a: 'Yes! Once you generate a cover letter, click the PDF button in the preview panel to download a formatted, print-ready PDF version.'
  },
]

export default function Support() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="space-y-8">
      <SEOHead
        title="Support Centre"
        description="Get help with CareerAI. Browse our FAQs, start a live chat, send an email, or read documentation to resolve any issue quickly."
        path="/support"
      />
      <PageHeader
        icon={LifeBuoy}
        title="Support Center"
        description="Get help, read docs, or connect with our team — we're here to help you succeed."
      />

      {/* Contact Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {CHANNELS.map(ch => (
          <div key={ch.title} className="glass rounded-2xl p-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center mb-4">
              <ch.icon size={22} className="text-muted-foreground" />
            </div>
            <h3 className="text-sm font-semibold mb-1.5">{ch.title}</h3>
            <p className="text-xs text-muted-foreground mb-5 leading-relaxed">{ch.desc}</p>
            <button className="btn-outline text-xs">{ch.btn}</button>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="glass rounded-2xl p-6 max-w-2xl">
        <h2 className="text-base font-semibold mb-5">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <div key={i} className="border border-border/40 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-accent/30 transition-colors"
              >
                <span className="text-sm font-medium">{faq.q}</span>
                <ChevronRight
                  size={14}
                  className={`text-muted-foreground shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-90' : ''}`}
                />
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 pt-1">
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
