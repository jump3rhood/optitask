import { createContext, useContext, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ot_user'))
    } catch {
      return null
    }
  })

  const navigate = useNavigate()

  const saveSession = useCallback((token, userData) => {
    localStorage.setItem('ot_token', token)
    localStorage.setItem('ot_user', JSON.stringify(userData))
    setUser(userData)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('ot_token')
    localStorage.removeItem('ot_user')
    setUser(null)
    navigate('/login', { replace: true })
  }, [navigate])

  const token = localStorage.getItem('ot_token')

  return (
    <AuthContext.Provider value={{ user, token, saveSession, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
