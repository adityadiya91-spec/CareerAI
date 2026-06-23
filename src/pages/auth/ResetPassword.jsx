import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bot, Eye, EyeOff, ShieldCheck } from 'lucide-react'
import SEOHead from '../../components/ui/SEOHead'

export default function ResetPassword() {
  const navigate = useNavigate()
  const [showPw, setShowPw] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <SEOHead
        title="Reset Password"
        description="Create a new secure password for your CareerAI account. Enter and confirm your new password to complete the reset process."
        path="/reset-password"
      />
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center mb-3">
            <Bot size={22} className="text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold">Reset password</h1>
          <p className="text-sm text-muted-foreground mt-1">Enter your new password below.</p>
        </div>

        <div className="glass rounded-2xl p-7 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="form-label">New Password</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} className="form-input pr-10" placeholder="Min. 8 characters" required />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
            <div>
              <label className="form-label">Confirm Password</label>
              <div className="relative">
                <input type={showConfirm ? 'text' : 'password'} className="form-input pr-10" placeholder="Repeat password" required />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
            <button type="submit" className="btn-primary w-full justify-center">
              <ShieldCheck size={14} /> Reset Password
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-5">
          Remembered your password?{' '}
          <Link to="/login" className="font-medium text-foreground hover:opacity-70 transition-opacity">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
