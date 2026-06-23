import { Link } from 'react-router-dom'
import { Bot, Mail, ArrowLeft } from 'lucide-react'
import SEOHead from '../../components/ui/SEOHead'

export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <SEOHead
        title="Forgot Password"
        description="Reset your CareerAI password. Enter your email address and we'll send you a secure link to create a new password."
        path="/forgot-password"
      />
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center mb-3">
            <Bot size={22} className="text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold">Forgot password?</h1>
          <p className="text-sm text-muted-foreground mt-1 text-center">
            Enter your email and we'll send a reset link.
          </p>
        </div>

        <div className="glass rounded-2xl p-7 space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mx-auto">
            <Mail size={24} className="text-muted-foreground" strokeWidth={1.5} />
          </div>

          <form className="space-y-4" onSubmit={e => e.preventDefault()}>
            <div>
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" placeholder="you@example.com" required />
            </div>
            <button type="submit" className="btn-primary w-full justify-center">
              <Mail size={14} /> Send Reset Link
            </button>
          </form>
        </div>

        <div className="flex justify-center mt-5">
          <Link to="/login" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={14} /> Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}
