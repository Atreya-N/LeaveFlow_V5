import { useState } from "react"
import Login from "./pages/auth/Login"
import Dashboard from "./pages/admin/Dashboard"
import {Routes, Route, Navigate} from "react-router-dom"

function App() {
  const [user, setUser] = useState(null)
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
          ? <Dashboard user = {user} />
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