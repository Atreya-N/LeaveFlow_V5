
import {
  LayoutDashboard,
  CalendarPlus,
  LogOut,
} from "lucide-react"

import { Link, useLocation } from "react-router-dom"

function EmployeeSidebar({ user, onLogout }) {
  const location = useLocation()

  const navLinkClass = (path) =>
    `flex items-center gap-[13px] rounded-[7px] px-[14px] py-[13px] text-[13px] transition ${
      location.pathname === path
        ? "font-bold"
        : "font-medium text-white/85 hover:bg-white/15 hover:text-white"
    }`

  const activeStyle = (path) =>
    location.pathname === path
      ? {
          backgroundColor: "var(--theme-light, #e6f0fb)",
          color: "var(--theme-text, #245b91)",
        }
      : {}

  return (
    <aside
      className="fixed left-0 top-0 z-50 flex h-screen w-[255px] flex-col overflow-y-auto px-4 py-[25px]"
      style={{
        backgroundColor: "var(--theme-primary, #2563a6)",
      }}
    >
      <div className="flex items-center gap-[11px] px-[10px] pb-[30px] pt-[5px]">
        <div
          className="flex h-[37px] w-[37px] items-center justify-center rounded-[9px] bg-white text-[21px] font-bold"
          style={{ color: "var(--theme-primary, #2563a6)" }}
        >
          L
        </div>

        <span className="text-[21px] font-bold text-white">
          LEAVEFLOW
        </span>
      </div>

      <div className="px-3 py-3 text-[10px] font-bold tracking-[1.2px] text-white/65">
        MAIN MENU
      </div>

      <nav className="flex flex-col gap-[7px]">
        <Link
          to="/employee/overview"
          className={navLinkClass("/employee/overview")}
          style={activeStyle("/employee/overview")}
        >
          <LayoutDashboard size={17} />
          Overview
        </Link>

        <Link
          to="/employee/apply-leave"
          className={navLinkClass("/employee/apply-leave")}
          style={activeStyle("/employee/apply-leave")}
        >
          <CalendarPlus size={17} />
          Apply Leaves
        </Link>
      </nav>

      <div className="mt-auto border-t border-white/20 pt-[18px]">
        <div className="mb-[10px] flex items-center gap-[10px] px-2 py-3">
          <div
            className="flex h-[37px] w-[37px] items-center justify-center rounded-full bg-white font-bold"
            style={{ color: "var(--theme-primary, #2563a6)" }}
          >
            {(user?.role || "employee").charAt(0).toUpperCase()}
          </div>

          <div>
            <strong className="block text-[12px] text-white">
              {user?.employee_id || "Employee"}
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
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </aside>
  )
}

export default EmployeeSidebar
