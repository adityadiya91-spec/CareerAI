import { Link, useLocation } from 'react-router-dom'
import {
  Bot, LayoutDashboard, BarChart3, FileText, ScanText, ShieldCheck,
  Sparkles, Mail, Globe, Linkedin, MessageSquare, Briefcase,
  Settings, User, LifeBuoy, LogOut, X
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard',   icon: LayoutDashboard, path: '/' },
      { label: 'Analytics',   icon: BarChart3,        path: '/analytics' },
    ]
  },
  {
    label: 'Resume Tools',
    items: [
      { label: 'Resume Builder',   icon: FileText,    path: '/resume-builder' },
      { label: 'Resume Parser',    icon: ScanText,    path: '/resume-parser' },
      { label: 'ATS Checker',      icon: ShieldCheck, path: '/ats-checker' },
      { label: 'Resume Optimizer', icon: Sparkles,    path: '/resume-optimizer' },
    ]
  },
  {
    label: 'Career Tools',
    items: [
      { label: 'Cover Letter',        icon: Mail,           path: '/cover-letter' },
      { label: 'Portfolio Generator', icon: Globe,           path: '/portfolio' },
      { label: 'LinkedIn Optimizer',  icon: Linkedin,        path: '/linkedin-optimizer' },
      { label: 'Interview Prep',      icon: MessageSquare,   path: '/interview-prep' },
    ]
  },
  {
    label: 'Tracking',
    items: [
      { label: 'Job Tracker', icon: Briefcase, path: '/job-tracker' },
    ]
  },
  {
    label: 'Account',
    items: [
      { label: 'Settings', icon: Settings, path: '/settings' },
      { label: 'Profile',  icon: User,     path: '/profile' },
      { label: 'Support',  icon: LifeBuoy, path: '/support' },
    ]
  },
]

export default function Sidebar({ isOpen, onClose }) {
  const { pathname } = useLocation()
  const { user, logout } = useAuth()

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Panel */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen w-[260px] flex flex-col
          glass-strong transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-border/50 shrink-0">
          <Link to="/" className="flex items-center gap-2.5" onClick={onClose}>
            <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-primary text-primary-foreground">
              <Bot size={16} strokeWidth={2.5} />
            </span>
            <span className="text-base font-bold tracking-tight">CareerAI</span>
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden btn-ghost p-1.5"
            aria-label="Close sidebar"
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav aria-label="Main navigation" className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
          {NAV_GROUPS.map(group => (
            <div key={group.label}>
              <p className="section-label mb-1">{group.label}</p>
              <div className="space-y-0.5">
                {group.items.map(item => {
                  const isActive = pathname === item.path
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      aria-current={isActive ? 'page' : undefined}
                      className={`nav-link ${isActive ? 'active' : ''}`}
                    >
                      <item.icon size={15} strokeWidth={isActive ? 2.5 : 2} aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User Section */}
        <div className="shrink-0 border-t border-border/50 p-3 space-y-1">
          <Link
            to="/profile"
            onClick={onClose}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent/50 transition-colors duration-150"
          >
            <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold shrink-0">
              {user?.initials || 'U'}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{user?.name || 'User'}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email || ''}</p>
            </div>
          </Link>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all duration-150"
          >
            <LogOut size={15} />
            <span>Log out</span>
          </button>
        </div>
      </aside>
    </>
  )
}
