import { createContext, useContext, useState, useEffect } from "react"
import type { ReactNode } from "react"

interface User {
  name: string
  email: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => boolean
  signup: (name: string, email: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser(userData)
    }
  }, [])

  const signup = (name: string, email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem("users") || "{}")
    if (users[email]) return false // user exists
    users[email] = { name, password }
    localStorage.setItem("users", JSON.stringify(users))
    const userData = { name, email }
    localStorage.setItem("user", JSON.stringify(userData))
    setUser(userData)
    return true
  }

  const login = (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem("users") || "{}")
    if (users[email] && users[email].password === password) {
      const userData = { name: users[email].name, email }
      localStorage.setItem("user", JSON.stringify(userData))
      setUser(userData)
      return true
    }
    return false
  }

  const logout = () => {
    localStorage.removeItem("user")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used within AuthProvider")
  return context
}
