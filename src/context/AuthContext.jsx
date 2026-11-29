import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import * as authApi from '../api/auth.js'
import { ensureSeed, getSession } from '../mock/store.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    ensureSeed()
    const session = getSession()
    if (session?.user) {
      setUser(session.user)
      setLoading(false)
      return
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (email, password) => {
    setError('')
    const session = await authApi.login(email, password)
    setUser(session.user)
    return session.user
  }, [])

  const register = useCallback(async (name, email, password) => {
    setError('')
    const session = await authApi.register(name, email, password)
    setUser(session.user)
    return session.user
  }, [])

  const logout = useCallback(async () => {
    await authApi.logout()
    setUser(null)
  }, [])

  const updateProfile = useCallback(async (name, email) => {
    const next = await authApi.saveProfile(name, email)
    setUser(next)
    return next
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      error,
      setError,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      updateProfile,
    }),
    [user, loading, error, login, register, logout, updateProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
