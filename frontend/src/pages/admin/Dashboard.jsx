import Sidebar from "../../components/admin/Sidebar"
import TopNavbar from "../../components/admin/TopNavbar"
import WelcomeSection from "../../components/admin/WelcomeSection"
import StatsGrid from "../../components/admin/StatsGrid"
import UserManagement from "../../components/admin/UserManagement"
import LeaveActivity from "../../components/admin/LeaveActivity"

function Dashboard({ onLogout }) {
  return (
    <div className="min-h-screen bg-[#f4f6fa]">

      <Sidebar />

      <main className="ml-[255px] min-h-screen">
        <TopNavbar />
        <h1 className="p-8 text-2xl font-bold text-[#243b64]">
          <WelcomeSection />
          <StatsGrid />
          <UserManagement />
          <LeaveActivity />
        </h1>
      </main>

    </div>
  )
}

export default Dashboard