import { Camera, Save } from 'lucide-react'
import SEOHead from '../components/ui/SEOHead'
import { useOutletContext } from 'react-router-dom'

export default function Profile() {
  const { user } = useOutletContext()

  return (
    <div className="space-y-6 max-w-2xl">
      <SEOHead
        title="My Profile"
        description="View and update your CareerAI profile — personal details, job title, location, and account information."
        path="/profile"
      />
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your personal information and account details.</p>
      </div>

      {/* Avatar Section */}
      <div className="glass rounded-2xl p-6 flex flex-col items-center text-center">
        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold">
            {user?.initials || 'U'}
          </div>
          <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-80 transition-opacity shadow-lg">
            <Camera size={14} />
          </button>
        </div>
        <p className="text-base font-semibold">{user?.name || 'User Name'}</p>
        <p className="text-sm text-muted-foreground">{user?.email || 'user@example.com'}</p>
      </div>

      {/* Form */}
      <div className="glass rounded-2xl p-6">
        <h2 className="text-sm font-semibold mb-5">Personal Information</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="form-label">First Name</label>
            <input type="text" className="form-input" defaultValue={user?.firstName || ''} />
          </div>
          <div>
            <label className="form-label">Last Name</label>
            <input type="text" className="form-input" defaultValue={user?.lastName || ''} />
          </div>
          <div className="sm:col-span-2">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input opacity-50 cursor-not-allowed"
              defaultValue={user?.email || ''}
              disabled
            />
            <p className="text-xs text-muted-foreground mt-1">Email cannot be changed directly. Contact support.</p>
          </div>
          <div className="sm:col-span-2">
            <label className="form-label">Job Title</label>
            <input type="text" className="form-input" placeholder="e.g. Software Engineer" />
          </div>
          <div className="sm:col-span-2">
            <label className="form-label">Location</label>
            <input type="text" className="form-input" placeholder="e.g. Bengaluru, India" />
          </div>
        </div>

        <div className="flex justify-end mt-6 pt-4 border-t border-border/50">
          <button className="btn-primary">
            <Save size={14} /> Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}
