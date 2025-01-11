import { ipcRenderer } from 'electron'
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { User } from '../types/user'

export interface AuthContextType {
  user: User | null
  loading: boolean
  isNewUser: boolean // Flag to indicate if the app should show the Sign-Up page
  login: (userData: User) => void
  logout: () => void
  onAuthStateChange: (callback: (user: User | null) => void) => () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [isNewUser, setIsNewUser] = useState<boolean>(true) // Start assuming it's a new user
  const subscribers = new Set<(user: User | null) => void>()

  const notifySubscribers = (newUser: User | null) => {
    subscribers.forEach((callback) => callback(newUser))
  }

  const login = async (userData: User) => {
    setUser(userData)
    setIsNewUser(false) // User is no longer new after login
    await ipcRenderer.invoke('auth:set-user', userData)
    notifySubscribers(userData)
  }

  const logout = async () => {
    setUser(null)
    setIsNewUser(true) // Reset to new user state on logout
    await ipcRenderer.invoke('auth:remove-user')
    notifySubscribers(null)
  }

  const onAuthStateChange = (callback: (user: User | null) => void) => {
    subscribers.add(callback)
    return () => {
      subscribers.delete(callback)
    }
  }

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true)
      const storedUser = await ipcRenderer.invoke('auth:get-user')
      if (storedUser) {
        setUser(storedUser)
        setIsNewUser(false) // Existing user
      } else {
        setIsNewUser(true) // No user data found, show Sign-Up
      }
      setLoading(false)
    }

    fetchUser()
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, loading, logout, onAuthStateChange, isNewUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
