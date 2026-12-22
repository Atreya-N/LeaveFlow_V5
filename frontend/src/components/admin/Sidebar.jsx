import {
  LayoutDashboard,
  Users,
  CalendarDays,
  LogOut,
} from "lucide-react"

function Sidebar({ user, onLogout, activePane, onPaneChange }) {
  const menuItems = [
    {
      id: "overview",
      label: "Overview",
      icon: LayoutDashboard,
    },
    {
      id: "users",
      label: "User Management",
      icon: Users,
    },
    {
      id: "leave-activity",
      label: "Leave Activity",
      icon: CalendarDays,
    },
  ]

  return (
    <aside
      className="fixed left-0 top-0 z-50 flex h-screen w-[255px] flex-col overflow-y-auto px-4 py-[25px]"
      style={{ backgroundColor: "var(--theme-primary)" }}
    >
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

      <div className="px-3 py-3 text-[10px] font-bold tracking-[1.2px] text-white/65">
        MAIN MENU
      </div>

      <nav className="flex flex-col gap-[7px]">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activePane === item.id

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onPaneChange(item.id)}
              className="flex w-full items-center gap-[13px] rounded-[7px] px-[14px] py-[13px] text-left text-[13px] transition"
              style={
                isActive
                  ? {
                      backgroundColor: "var(--theme-light)",
                      color: "var(--theme-text)",
                      fontWeight: 700,
                    }
                  : {
                      color: "rgba(255,255,255,0.85)",
                      fontWeight: 500,
                    }
              }
            >
              <Icon
                size={17}
                strokeWidth={isActive ? 2 : 1.8}
              />

              {item.label}
            </button>
          )
        })}
      </nav>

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