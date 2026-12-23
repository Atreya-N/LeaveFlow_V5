
import { useEffect, useState } from "react"

import ManagerSidebar from "../../components/manager/ManagerSidebar"
import TopNavbar from "../../components/admin/TopNavbar"
import DashboardFooter from "../../components/admin/DashboardFooter"
import ManagerTeamTable from "../../components/manager/ManagerTeamTable"

import { getManagerStats } from "../../api/manager"

function ManagerDashboard({ user, onLogout }) {
  const theme = {
    primary: "#28764b",
    hover: "#205e3c",
    light: "#e4f3e9",
    text: "#2f7a4d",
  }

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

  return (
    <div
      className="min-h-screen bg-[#f4f6fa] text-[#263445]"
      style={{
        "--theme-primary": theme.primary,
        "--theme-hover": theme.hover,
        "--theme-light": theme.light,
        "--theme-text": theme.text,
      }}
    >
      <ManagerSidebar user={user} onLogout={onLogout} />

      <main id="overview" className="ml-[255px] min-h-screen">
        <TopNavbar user={user} />

        <div className="mx-auto max-w-[1550px] px-[4%] py-[35px]">
          <div className="mb-[30px]">
            <h1
              className="mb-[9px] text-[27px] font-bold"
              style={{ color: "var(--theme-primary)" }}
            >
              Manager Dashboard
            </h1>

            <p className="text-[14px] text-[#778396]">
              Welcome back, {user?.employee_id || "Manager"}. Manage your team
              and monitor leave activity here.
            </p>
          </div>

          {statsError && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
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
                className="rounded-xl border border-[#e8edf3] bg-white p-5 shadow-sm"
              >
                <p className="mb-3 text-[12px] font-medium text-[#778396]">
                  {item.label}
                </p>

                <p
                  className="text-[29px] font-bold"
                  style={{ color: "var(--theme-primary)" }}
                >
                  {statsLoading ? "—" : item.value}
                </p>
              </div>
            ))}
          </div>

          <ManagerTeamTable />
        </div>

        <DashboardFooter />
      </main>
    </div>
  )
}

export default ManagerDashboard
