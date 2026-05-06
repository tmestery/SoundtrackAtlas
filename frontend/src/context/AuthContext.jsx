import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import apiClient from '../api/client'

const AuthContext = createContext(null)

function parseJwt(token) {
  try {
    const [, payload] = token.split('.')
    return JSON.parse(atob(payload))
  } catch (_error) {
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
      const parsedUser = parseJwt(token)
      if (parsedUser) {
        const normalized = {
          id: parsedUser.id,
          email: parsedUser.email,
          role: parsedUser.role || 'user',
        }
        setUser(normalized)
        localStorage.setItem('user', JSON.stringify(normalized))
      }
    } else {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      setUser(null)
    }
  }, [token])

  async function login(credentials) {
    const { data } = await apiClient.post('/auth/login', credentials)
    setToken(data.token)
    return data
  }

  async function signup(payload) {
    const { data } = await apiClient.post('/auth/signup', payload)
    if (data.token) {
      setToken(data.token)
    }
    return data
  }

  function logout() {
    setToken(null)
  }

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      login,
      signup,
      logout,
    }),
    [token, user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
