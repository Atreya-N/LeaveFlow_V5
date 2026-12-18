function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-[255px] flex-col overflow-y-auto bg-[#243b64] px-4 py-[25px]">

      {/* Logo */}
      <div className="flex items-center gap-[11px] px-[10px] pb-[30px] pt-[5px]">
        <div className="flex h-[37px] w-[37px] items-center justify-center rounded-[9px] bg-white text-[21px] font-bold text-[#243b64]">
          L
        </div>

        <span className="text-[21px] font-bold text-white">
          LEAVEFLOW
        </span>
      </div>

      {/* Menu label */}
      <div className="px-3 py-3 text-[10px] font-bold tracking-[1.2px] text-[#aebed6]">
        MAIN MENU
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-[7px]">

        <a href="#overview" className="flex items-center gap-[13px] rounded-[7px] bg-[#dce6f5] px-[14px] py-[13px] text-[13px] font-bold text-[#243b64]">
          <span className="w-5 text-center text-[17px]">▦</span>
          Overview
        </a>

        <a href="#users" className="flex items-center gap-[13px] rounded-[7px] px-[14px] py-[13px] text-[13px] font-medium text-[#e0e8f4] transition hover:bg-[#34517e] hover:text-white">
          <span className="w-5 text-center text-[17px]">♙</span>
          User Management
        </a>

        <a href="#leave-activity" className="flex items-center gap-[13px] rounded-[7px] px-[14px] py-[13px] text-[13px] font-medium text-[#e0e8f4] transition hover:bg-[#34517e] hover:text-white">
          <span className="w-5 text-center text-[17px]">▤</span>
          Leave Activity
        </a>

        <a href="#assignments" className="flex items-center gap-[13px] rounded-[7px] px-[14px] py-[13px] text-[13px] font-medium text-[#e0e8f4] transition hover:bg-[#34517e] hover:text-white">
          <span className="w-5 text-center text-[17px]">⇄</span>
          Manager Assignments
        </a>

      </nav>

      {/* Bottom section */}
      <div className="mt-auto border-t border-[#40577c] pt-[18px]">

        <div className="mb-[10px] flex items-center gap-[10px] px-2 py-3">
          <div className="flex h-[37px] w-[37px] items-center justify-center rounded-full bg-[#dce6f5] font-bold text-[#243b64]">
            A
          </div>

          <div>
            <strong className="block text-[12px] text-white">
              Administrator
            </strong>
            <span className="text-[10px] text-[#aebed6]">
              Administrator
            </span>
          </div>
        </div>

        <button className="w-full rounded-[7px] px-[14px] py-3 text-left text-[13px] text-[#e0e8f4] transition hover:bg-[#34517e] hover:text-white">
          ↪ Logout
        </button>

      </div>

    </aside>
  )
}

export default Sidebar
