import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const DEFAULT_API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const getApiUrl = () => {
  return localStorage.getItem('api_url') || DEFAULT_API
}

axios.defaults.baseURL = getApiUrl()
axios.defaults.headers.common['ngrok-skip-browser-warning'] = 'true'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const username = localStorage.getItem('username')
    const isAdmin = localStorage.getItem('is_admin') === 'true'
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      setUser({ username, isAdmin })
    }
    setLoading(false)
  }, [])

  const login = async (username, password) => {
    const res = await axios.post('/login', { username, password })
    const { token, is_admin } = res.data
    localStorage.setItem('token', token)
    localStorage.setItem('username', username)
    localStorage.setItem('is_admin', is_admin)
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    setUser({ username, isAdmin: is_admin })
    return res.data
  }

  const logout = () => {
    localStorage.clear()
    delete axios.defaults.headers.common['Authorization']
    setUser(null)
  }

  const setApiUrl = (url) => {
    localStorage.setItem('api_url', url)
    axios.defaults.baseURL = url
  }

  const getApiUrlContext = () => {
      return getApiUrl()
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, setApiUrl, getApiUrl: getApiUrlContext }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
export { axios }
