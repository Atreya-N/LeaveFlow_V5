function TopNavbar({ user }) {
  const role = user?.role || "employee"

  return (
    <header className="sticky top-0 z-40 flex h-[72px] items-center justify-between border-b border-[#e5e9f0] bg-white px-[4%]">

      <div className="text-[15px] font-semibold text-[#52647a]">
        {role.charAt(0).toUpperCase() + role.slice(1)} Portal
      </div>

      <div className="flex items-center gap-3">
        <span
          className="rounded-full px-[13px] py-2 text-[11px] font-bold uppercase"
          style={{
            backgroundColor: "var(--theme-light)",
            color: "var(--theme-text)"
          }}
        >
          {role}
        </span>
      </div>

    </header>
  )
}

export default TopNavbar
