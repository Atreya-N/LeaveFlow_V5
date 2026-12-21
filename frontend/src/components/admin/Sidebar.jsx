
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  ArrowLeftRight,
  LogOut,
} from "lucide-react"

function Sidebar({ user, onLogout }) {
  return (
    <aside
      className="fixed left-0 top-0 z-50 flex h-screen w-[255px] flex-col overflow-y-auto px-4 py-[25px]"
      style={{ backgroundColor: "var(--theme-primary)" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-[11px] px-[10px] pb-[30px] pt-[5px]">
        <div
          className="flex h-[37px] w-[37px] items-center justify-center rounded-[9px] bg-white text-[21px] font-bold"
          style={{ color: "var(--theme-primary)" }}
        >
          L
        </div>

        <span className="text-[21px] font-bold text-white">
          LEAVEFLOW
        </span>
      </div>

      {/* Menu label */}
      <div className="px-3 py-3 text-[10px] font-bold tracking-[1.2px] text-white/65">
        MAIN MENU
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-[7px]">

        <a
          href="#overview"
          className="flex items-center gap-[13px] rounded-[7px] px-[14px] py-[13px] text-[13px] font-bold"
          style={{
            backgroundColor: "var(--theme-light)",
            color: "var(--theme-text)",
          }}
        >
          <LayoutDashboard size={17} strokeWidth={2} />
          Overview
        </a>

        <a
          href="#users"
          className="flex items-center gap-[13px] rounded-[7px] px-[14px] py-[13px] text-[13px] font-medium text-white/85 transition hover:bg-white/15 hover:text-white"
        >
          <Users size={17} strokeWidth={1.8} />
          User Management
        </a>

        <a
          href="#leave-activity"
          className="flex items-center gap-[13px] rounded-[7px] px-[14px] py-[13px] text-[13px] font-medium text-white/85 transition hover:bg-white/15 hover:text-white"
        >
          <CalendarDays size={17} strokeWidth={1.8} />
          Leave Activity
        </a>

        <a
          href="#assignments"
          className="flex items-center gap-[13px] rounded-[7px] px-[14px] py-[13px] text-[13px] font-medium text-white/85 transition hover:bg-white/15 hover:text-white"
        >
          <ArrowLeftRight size={17} strokeWidth={1.8} />
          Manager Assignments
        </a>

      </nav>

      {/* Bottom section */}
      <div className="mt-auto border-t border-white/20 pt-[18px]">

        <div className="mb-[10px] flex items-center gap-[10px] px-2 py-3">
          <div
            className="flex h-[37px] w-[37px] items-center justify-center rounded-full bg-white font-bold"
            style={{ color: "var(--theme-primary)" }}
          >
            {(user?.role || "employee").charAt(0).toUpperCase()}
          </div>

          <div>
            <strong className="block text-[12px] capitalize text-white">
              {user?.employee_id || "User"}
            </strong>

            <span className="text-[10px] capitalize text-white/65">
              {user?.role || "employee"}
            </span>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="flex w-full items-center gap-[10px] rounded-[7px] px-[14px] py-3 text-left text-[13px] text-white/85 transition hover:bg-white/15 hover:text-white"
        >
          <LogOut size={17} strokeWidth={1.8} />
          Logout
        </button>

      </div>
    </aside>
  )
}

export default Sidebar
