import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout/Layout'

// Pages
import Dashboard        from './pages/Dashboard'
import ResumeBuilder    from './pages/ResumeBuilder'
import ResumeParser     from './pages/ResumeParser'
import ATSChecker       from './pages/ATSChecker'
import ResumeOptimizer  from './pages/ResumeOptimizer'
import CoverLetter      from './pages/CoverLetter'
import Portfolio        from './pages/Portfolio'
import LinkedInOptimizer from './pages/LinkedInOptimizer'
import InterviewPrep    from './pages/InterviewPrep'
import JobTracker       from './pages/JobTracker'
import Analytics        from './pages/Analytics'
import Settings         from './pages/Settings'
import Profile          from './pages/Profile'
import Support          from './pages/Support'

// Auth Pages
import Login            from './pages/auth/Login'
import Register         from './pages/auth/Register'
import ForgotPassword   from './pages/auth/ForgotPassword'
import ResetPassword    from './pages/auth/ResetPassword'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Auth Routes */}
          <Route path="/login"           element={<Login />} />
          <Route path="/register"        element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password"  element={<ResetPassword />} />

          {/* Protected App Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index                            element={<Dashboard />} />
            <Route path="resume-builder"            element={<ResumeBuilder />} />
            <Route path="resume-parser"             element={<ResumeParser />} />
            <Route path="ats-checker"               element={<ATSChecker />} />
            <Route path="resume-optimizer"          element={<ResumeOptimizer />} />
            <Route path="cover-letter"              element={<CoverLetter />} />
            <Route path="portfolio"                 element={<Portfolio />} />
            <Route path="linkedin-optimizer"        element={<LinkedInOptimizer />} />
            <Route path="interview-prep"            element={<InterviewPrep />} />
            <Route path="job-tracker"               element={<JobTracker />} />
            <Route path="analytics"                 element={<Analytics />} />
            <Route path="settings"                  element={<Settings />} />
            <Route path="profile"                   element={<Profile />} />
            <Route path="support"                   element={<Support />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
