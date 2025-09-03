import React, { createContext, useContext, useEffect, useState } from 'react'
import client from '../api/axiosClient'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'))
    } catch (e) {
      return null
    }
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // fetch profile if tokens exist but no user
    const access = localStorage.getItem('access_token')
    if (access && !user) {
      client
        .get('/accounts/profile/')
        .then((r) => {
          setUser(r.data)
          localStorage.setItem('user', JSON.stringify(r.data))
        })
        .catch(() => {})
    }
  }, [])

  const login = async (credentials) => {
    setLoading(true)
    const res = await client.post('/accounts/token/', credentials)
    localStorage.setItem('access_token', res.data.access)
    localStorage.setItem('refresh_token', res.data.refresh)
    const profile = await client.get('/accounts/profile/')
    localStorage.setItem('user', JSON.stringify(profile.data))
    setUser(profile.data)
    setLoading(false)
    return profile.data
  }

  const register = async (payload) => {
    await client.post('/accounts/register/', payload)
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
