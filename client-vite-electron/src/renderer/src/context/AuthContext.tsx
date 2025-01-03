import { ipcRenderer } from 'electron' // Import ipcRenderer for communication with the main process
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { User } from '../types/user'

export interface AuthContextType {
  user: User | null
  loading: boolean
  login: (userData: User) => void
  logout: () => void
  onAuthStateChange: (callback: (user: User | null) => void) => () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthContextType['user']>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const subscribers = new Set<(user: AuthContextType['user']) => void>()

  const contextValue: AuthContextType = {
    user,
    loading,
    login: async (userData) => {
      const storedUser = await ipcRenderer.invoke('auth/login', userData)
      setUser(storedUser)
      notifySubscribers(storedUser)
    },
    logout: async () => {
      await ipcRenderer.invoke('auth/logout')
      setUser(null)
      notifySubscribers(null)
    },
    onAuthStateChange: (callback: (user: User | null) => void) => {
      subscribers.add(callback)
      return () => {
        subscribers.delete(callback)
      }
    }
  }

  // Notify all subscribers about auth state changes
  const notifySubscribers: (user: AuthContextType['user']) => void = (newUser) => {
    subscribers.forEach((callback) => callback(newUser))
  }

  // Load user from main process on mount (using IPC)
  useEffect(() => {
    const loadUser: () => Promise<void> = async () => {
      const storedUser = await ipcRenderer.invoke('auth/getUser')
      if (storedUser) {
        setUser(storedUser)
      }
      setLoading(false)
    }

    loadUser()
  }, [])

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
}

// Custom hook to use the AuthContext
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
