import { useState, useEffect } from "react"
import Login from "./pages/auth/Login"
import Dashboard from "./pages/admin/Dashboard"
import {Routes, Route, Navigate} from "react-router-dom"
import { getCurrentUser, logoutUser } from "./api/auth"

function App() {
  const [user, setUser] = useState(null)

  const [loading, setLoading] = useState(true)

  useEffect(() => {
      const restoreSession = async () => {
          try {
              const currentUser = await getCurrentUser()
              setUser(currentUser)
          } catch (error) {
              setUser(null)
          } finally {
              setLoading(false)
          }
      }

      restoreSession()
  }, [])

  const handleLogout = async () => {
    try {
        await logoutUser()
    } catch (error) {
        console.error("Logout failed:", error)
    } finally {
        setUser(null)
    }
  }
  
  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <Routes>

      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route
        path="/login"
        element={<Login setUser={setUser} />}
      />

      <Route
        path = "/admin/dashboard"
        element = {
          user?.role === "admin"
          ? <Dashboard user={user} onLogout={handleLogout} />
          : <Navigate to= "/login" replace />
        }
      />

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>
  )
}

export default App