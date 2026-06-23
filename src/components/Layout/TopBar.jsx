import { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { Menu, Search, Sun, Moon, Bell, User, Settings, LogOut, ChevronRight } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { useAuth } from '../../context/AuthContext'

// Map paths to breadcrumb labels
const BREADCRUMBS = {
  '/':                  ['Dashboard'],
  '/analytics':         ['Analytics'],
  '/resume-builder':    ['Resume Tools', 'Resume Builder'],
  '/resume-parser':     ['Resume Tools', 'Resume Parser'],
  '/ats-checker':       ['Resume Tools', 'ATS Checker'],
  '/resume-optimizer':  ['Resume Tools', 'Resume Optimizer'],
  '/cover-letter':      ['Career Tools', 'Cover Letter'],
  '/portfolio':         ['Career Tools', 'Portfolio Generator'],
  '/linkedin-optimizer':['Career Tools', 'LinkedIn Optimizer'],
  '/interview-prep':    ['Career Tools', 'Interview Prep'],
  '/job-tracker':       ['Tracking', 'Job Tracker'],
  '/settings':          ['Account', 'Settings'],
  '/profile':           ['Account', 'Profile'],
  '/support':           ['Account', 'Support'],
}

export default function TopBar({ onMenuClick }) {
  const { isDark, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const crumbs = BREADCRUMBS[pathname] || [pathname.slice(1)]

  return (
    <header className="sticky top-0 z-30 h-16 glass-topbar flex items-center gap-4 px-4 sm:px-6">
      {/* Hamburger — mobile only */}
      <button
        onClick={onMenuClick}
        className="lg:hidden btn-ghost p-2"
        aria-label="Open sidebar"
      >
        <Menu size={18} />
      </button>

      {/* Breadcrumbs */}
      <nav className="hidden sm:flex items-center gap-1.5 text-sm">
        {crumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={12} className="text-muted-foreground" />}
            <span className={i === crumbs.length - 1 ? 'font-medium' : 'text-muted-foreground'}>
              {crumb}
            </span>
          </span>
        ))}
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search */}
      <div role="search" className="hidden md:flex items-center gap-2 glass rounded-lg px-3 py-1.5 max-w-xs w-full border border-border/40">
        <Search size={14} className="text-muted-foreground shrink-0" aria-hidden="true" />
        <input
          type="search"
          id="topbar-search"
          name="search"
          placeholder="Search..."
          aria-label="Search CareerAI"
          className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-full"
        />
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="btn-ghost p-2"
        aria-label="Toggle theme"
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
      </button>

      {/* Notifications */}
      <button className="btn-ghost p-2 relative" aria-label="Notifications">
        <Bell size={16} />
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
      </button>

      {/* Avatar Dropdown */}
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold hover:opacity-80 transition-opacity"
          aria-label="User menu"
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
        >
          {user?.initials || 'U'}
        </button>

        {dropdownOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
            <div className="absolute right-0 top-10 z-50 w-48 glass rounded-xl border border-border shadow-xl overflow-hidden animate-fade-in">
              <div className="px-3 py-2.5 border-b border-border/50">
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              </div>
              <div className="p-1">
                <Link to="/profile" onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-accent/50 transition-colors">
                  <User size={14} /> Profile
                </Link>
                <Link to="/settings" onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-accent/50 transition-colors">
                  <Settings size={14} /> Settings
                </Link>
                <button onClick={logout}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-colors">
                  <LogOut size={14} /> Log out
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  )
}
