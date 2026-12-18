function TopNavbar() {
  return (
    <header className="sticky top-0 z-40 flex h-[72px] items-center justify-between border-b border-[#e5e9f0] bg-white px-[4%]">

      <div className="text-[15px] font-semibold text-[#52647a]">
        Administration Portal
      </div>

      <div className="flex items-center gap-3">
        <span className="rounded-full bg-[#edf2fa] px-[13px] py-2 text-[11px] font-bold text-[#243b64]">
          ADMIN
        </span>
      </div>

    </header>
  )
}

export default TopNavbar
