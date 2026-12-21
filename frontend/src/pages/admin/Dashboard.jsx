import Sidebar from "../../components/admin/Sidebar"
import TopNavbar from "../../components/admin/TopNavbar"
import WelcomeSection from "../../components/admin/WelcomeSection"
import StatsGrid from "../../components/admin/StatsGrid"
import UserManagement from "../../components/admin/UserManagement"
import LeaveActivity from "../../components/admin/LeaveActivity"
import ManagerAssignments from "../../components/admin/ManagerAssignments"
import DashboardFooter from "../../components/admin/DashboardFooter"

import { useEffect, useState } from "react"
import { getAdminDashboard } from "../../api/admin"

function Dashboard({ user, onLogout }) {
  const [stats, setStats] = useState(null)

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
    <Sidebar user={user} onLogout={onLogout} />

      <main className="ml-[255px] min-h-screen">
        <TopNavbar user={user} />

        <div className="mx-auto max-w-[1550px] px-[4%] py-[35px]">
          <WelcomeSection user={user} />
          <StatsGrid stats={stats} />
          <UserManagement />
          <LeaveActivity />
          <ManagerAssignments />
        </div>

        <DashboardFooter />
      </main>
    </div>
  )
}

export default Dashboard
