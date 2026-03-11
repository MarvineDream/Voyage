"use client"

import { createContext, useContext, useState, ReactNode, useEffect } from "react"
import type { PassengerCategory } from "@/lib/booking-context"
import { getCategoryFromBirthDate } from "@/lib/booking-context"

export type VerificationStatus = "pending" | "verified" | "rejected"

export type User = {
  id: string
  email: string
  firstName: string
  lastName: string
  birthDate: string
  phone: string
  idNumber: string
  category: PassengerCategory
  verificationStatus: VerificationStatus
  isStudentVerified: boolean
  createdAt: string
}

type AuthContextType = {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: Omit<User, "id" | "category" | "verificationStatus" | "isStudentVerified" | "createdAt">, password: string) => Promise<boolean>
  logout: () => void
  updateUser: (data: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Simulated user storage (in production, this would be a database)
const STORAGE_KEY = "setrag_user"

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user on mount
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      setUser(JSON.parse(stored))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    // Check stored users
    const usersStr = localStorage.getItem("setrag_users") || "[]"
    const users = JSON.parse(usersStr)
    const foundUser = users.find((u: User & { password: string }) => 
      u.email === email && u.password === password
    )
    
    if (foundUser) {
      const { password: _, ...userData } = foundUser
      setUser(userData)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
      return true
    }
    
    return false
  }

  const register = async (
    userData: Omit<User, "id" | "category" | "verificationStatus" | "isStudentVerified" | "createdAt">,
    password: string
  ): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    const category = getCategoryFromBirthDate(userData.birthDate)
    
    const newUser: User = {
      ...userData,
      id: `USR-${Date.now()}`,
      category,
      verificationStatus: "pending",
      isStudentVerified: false,
      createdAt: new Date().toISOString(),
    }
    
    // Store user
    const usersStr = localStorage.getItem("setrag_users") || "[]"
    const users = JSON.parse(usersStr)
    users.push({ ...newUser, password })
    localStorage.setItem("setrag_users", JSON.stringify(users))
    
    setUser(newUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
    
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updated = { ...user, ...data }
      setUser(updated)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
