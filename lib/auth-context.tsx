'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export type User = {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'candidate' | 'recruiter' | 'admin'
  lifescore: number
  verified: boolean
  joinedDate: Date
}

type AuthContextType = {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Simulate loading user from session/localStorage
  useEffect(() => {
    const storedUser = typeof window !== 'undefined' ? localStorage.getItem('user') : null
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Failed to parse stored user', error)
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Mock login - in production, call your API
    const mockUser: User = {
      id: '1',
      email,
      name: email.split('@')[0],
      role: 'candidate',
      lifescore: 78,
      verified: true,
      joinedDate: new Date(),
    }
    localStorage.setItem('user', JSON.stringify(mockUser))
    setUser(mockUser)
  }

  const signup = async (email: string, password: string, name: string) => {
    // Mock signup - in production, call your API
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      role: 'candidate',
      lifescore: 0,
      verified: false,
      joinedDate: new Date(),
    }
    localStorage.setItem('user', JSON.stringify(mockUser))
    setUser(mockUser)
  }

  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
