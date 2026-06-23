import { Settings as SettingsIcon, User, Bell, Shield, Palette, CreditCard, ChevronRight } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'

const SETTINGS_ITEMS = [
  { icon: User,       title: 'Profile',              desc: 'Update your personal information and avatar.',     to: '/profile' },
  { icon: Bell,       title: 'Notifications',         desc: 'Manage email, push, and in-app notifications.',   to: '#' },
  { icon: Shield,     title: 'Privacy & Security',   desc: 'Password, 2FA, and data privacy controls.',       to: '#' },
  { icon: Palette,    title: 'Appearance',            desc: 'Theme preferences, font size, and display.',      to: '#' },
  { icon: CreditCard, title: 'Billing',               desc: 'Subscription plan, payment method, invoices.',    to: '#' },
]

export default function Settings() {
  return (
    <div className="space-y-6 max-w-2xl">
      <SEOHead
        title="Settings"
        description="Manage your CareerAI account preferences — profile, notifications, privacy, appearance, and billing settings."
        path="/settings"
      />
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your account preferences and configurations.</p>
      </div>

      <div className="space-y-3">
        {SETTINGS_ITEMS.map(item => (
          <a key={item.title} href={item.to} className="settings-item group">
            <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center shrink-0">
              <item.icon size={18} className="text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
            </div>
            <ChevronRight size={16} className="text-muted-foreground shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </a>
        ))}
      </div>
    </div>
  )
}
