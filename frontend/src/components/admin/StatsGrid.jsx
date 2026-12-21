import StatCard from "./StatCard"
import {
  Users,
  BriefcaseBusiness,
  ShieldCheck,
  CalendarDays
} from "lucide-react"

function StatsGrid({ stats }) {
  return (
    <div className="mb-[35px] grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="TOTAL EMPLOYEES"
        value={stats?.total_employees ?? 0}
        icon={<Users size={22} strokeWidth={1.8} />}
      />

      <StatCard
        title="TOTAL MANAGERS"
        value={stats?.total_managers ?? 0}
        icon={<BriefcaseBusiness size={22} strokeWidth={1.8} />}
      />

      <StatCard
        title="TOTAL ADMINS"
        value={stats?.total_admins ?? 0}
        icon={<ShieldCheck size={22} strokeWidth={1.8} />}
      />

      <StatCard
        title="TOTAL LEAVE REQUESTS"
        value={stats?.total_leave_requests ?? 0}
        icon={<CalendarDays size={22} strokeWidth={1.8} />}
      />

    </div>
  )
}

export default StatsGrid