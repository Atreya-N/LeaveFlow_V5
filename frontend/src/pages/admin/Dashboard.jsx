
import { useEffect, useState } from "react"

import Sidebar from "../../components/admin/Sidebar"
import TopNavbar from "../../components/admin/TopNavbar"
import WelcomeSection from "../../components/admin/WelcomeSection"
import StatsGrid from "../../components/admin/StatsGrid"
import UserManagement from "../../components/admin/UserManagement"
import LeaveActivity from "../../components/admin/LeaveActivity"
import DashboardFooter from "../../components/admin/DashboardFooter"

import { getAdminDashboard } from "../../api/admin"

function Dashboard({ user, onLogout }) {
  const [stats, setStats] = useState(null)
  const [activePane, setActivePane] = useState("overview")

  const themes = {
    employee: {
      primary: "#243b64",
      hover: "#34517e",
      light: "#e3edfc",
      text: "#3567b7",
    },
    admin: {
      primary: "#a83d48",
      hover: "#87313b",
      light: "#fde8e8",
      text: "#b54747",
    },
    manager: {
      primary: "#28764b",
      hover: "#205e3c",
      light: "#e4f3e9",
      text: "#2f7a4d",
    },
  }

  const theme = themes[user?.role] || themes.employee

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getAdminDashboard()
        setStats(data)
      } catch (error) {
        console.error("Dashboard statistics error: ", error)
      }
    }

    fetchStats()
  }, [])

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
      <Sidebar
        user={user}
        onLogout={onLogout}
        activePane={activePane}
        onPaneChange={setActivePane}
      />

      <main className="ml-[255px] flex min-h-screen flex-col">
        <TopNavbar user={user} />

        <div className="mx-auto w-full max-w-[1550px] flex-1 px-[4%] py-[35px]">
          {activePane === "overview" && (
            <>
              <WelcomeSection user={user} />
              <StatsGrid stats={stats} />
              <UserManagement mode="overview" />
            </>
          )}

          {activePane === "users" && (
            <UserManagement mode="management" />
          )}

          {activePane === "leave-activity" && (
            <LeaveActivity />
          )}
        </div>

        <DashboardFooter />
      </main>
    </div>
  )
}

export default Dashboard
