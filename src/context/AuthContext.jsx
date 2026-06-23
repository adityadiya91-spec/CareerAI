import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const MOCK_USER = {
  id: '1',
  firstName: 'Aditya',
  lastName: 'Pandey',
  name: 'Aditya Pandey',
  email: 'aditya@careerai.io',
  avatar: null,
  initials: 'AP',
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const login = (credentials) => {
    // Mock login — always succeeds
    setUser(MOCK_USER)
    setIsAuthenticated(true)
    return Promise.resolve(MOCK_USER)
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
  }

  const register = (data) => {
    setUser({ ...MOCK_USER, ...data })
    setIsAuthenticated(true)
    return Promise.resolve(MOCK_USER)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
