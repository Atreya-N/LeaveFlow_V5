
import { useState, useEffect } from "react"
import { Routes, Route, Navigate } from "react-router-dom"

import Login from "./pages/auth/Login"
import Dashboard from "./pages/admin/Dashboard"
import MyLeaveHistory from "./pages/manager/MyLeaveHistory"
import EmployeeDashboard from "./pages/employee/EmployeeDashboard"

import ManagerSidebar from "./components/manager/ManagerSidebar"
import ManagerLeaveRequests from "./components/manager/ManagerLeaveRequests"
import TopNavbar from "./components/admin/TopNavbar"
import DashboardFooter from "./components/admin/DashboardFooter"
import ManagerTeamTable from "./components/manager/ManagerTeamTable"

import { getCurrentUser, logoutUser } from "./api/auth"
import { getManagerStats } from "./api/manager"


function ManagerTeamLeavePage({ user, onLogout }) {
  const [stats, setStats] = useState({
    teamMembers: 0,
    pendingRequests: 0,
    approvedRequests: 0,
    rejectedRequests: 0,
  })

  const [statsLoading, setStatsLoading] = useState(true)
  const [statsError, setStatsError] = useState("")

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setStatsError("")
        const data = await getManagerStats()
        setStats(data)
      } catch (error) {
        setStatsError(error.message || "Unable to load dashboard statistics")
      } finally {
        setStatsLoading(false)
      }
    }

    fetchStats()
  }, [])

  const theme = {
    primary: "#28764b",
    hover: "#205e3c",
    light: "#e4f3e9",
    text: "#2f7a4d",
  }

  return (
    <div
      className="min-h-screen bg-[#f4f6fa]"
      style={{
        "--theme-primary": theme.primary,
        "--theme-hover": theme.hover,
        "--theme-light": theme.light,
        "--theme-text": theme.text,
      }}
    >
      <ManagerSidebar user={user} onLogout={onLogout} />

      <main className="ml-[255px] flex min-h-screen flex-col">
        <TopNavbar user={user} />

        <div className="mx-auto w-full max-w-[1550px] flex-1 px-[4%] py-[35px]">
          <div className="mb-7">
            <h1 className="mb-2 text-[23px] font-bold text-[#243b64]">
              Team Leaves
            </h1>

            <p className="text-[13px] text-[#8792a2]">
              Review and manage leave applications submitted by your direct team members.
            </p>
          </div>

          {statsError && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {statsError}
            </div>
          )}

          <div className="mb-[30px] grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Team Members", value: stats.teamMembers },
              { label: "Pending Requests", value: stats.pendingRequests },
              { label: "Approved Requests", value: stats.approvedRequests },
              { label: "Rejected Requests", value: stats.rejectedRequests },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-[11px] border border-[#e7ebf1] bg-white p-5 shadow-sm"
              >
                <p className="mb-3 text-[12px] text-[#8792a2]">
                  {item.label}
                </p>

                <p className="text-[25px] font-bold text-[#28764b]">
                  {statsLoading ? "..." : item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mb-[30px]">
            <ManagerTeamTable />
          </div>

          <ManagerLeaveRequests />
        </div>

        <DashboardFooter />
      </main>
    </div>
  )
}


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
        element={
          <Navigate
            to={
              user?.role === "manager"
                ? "/manager/my-leave"
                : user?.role === "admin"
                ? "/admin/dashboard"
                : user?.role === "employee"
                ? "/employee/overview"
                : "/login"
            }
            replace
          />
        }
      />

      <Route
        path="/login"
        element={<Login setUser={setUser} />}
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          user?.role === "admin"
            ? <Dashboard user={user} onLogout={handleLogout} />
            : <Navigate to="/login" replace />
        }
      />

      {/* Manager Routes */}
      <Route
        path="/manager/dashboard"
        element={
          user?.role === "manager"
            ? <Navigate to="/manager/my-leave" replace />
            : <Navigate to="/login" replace />
        }
      />

      <Route
        path="/manager/my-leave"
        element={
          user?.role === "manager"
            ? <MyLeaveHistory user={user} onLogout={handleLogout} />
            : <Navigate to="/login" replace />
        }
      />

      <Route
        path="/manager/team-leave"
        element={
          user?.role === "manager"
            ? <ManagerTeamLeavePage user={user} onLogout={handleLogout} />
            : <Navigate to="/login" replace />
        }
      />

      {/* Employee Routes */}
      <Route
        path="/employee/overview"
        element={
          user?.role === "employee"
            ? <EmployeeDashboard user={user} onLogout={handleLogout} />
            : <Navigate to="/login" replace />
        }
      />

      <Route
        path="/employee/apply-leave"
        element={
          user?.role === "employee"
            ? <EmployeeDashboard user={user} onLogout={handleLogout} />
            : <Navigate to="/login" replace />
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
