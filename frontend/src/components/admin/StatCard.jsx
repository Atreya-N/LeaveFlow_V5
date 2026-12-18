function StatCard({ title, value, icon }) {
  return (
    <div className="rounded-[11px] border border-[#e7ebf1] bg-white p-[22px] shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[11px] font-bold text-[#778396]">
          {title}
        </span>

        <span className="text-xl text-[#243b64]">
          {icon}
        </span>
      </div>

      <div className="text-[27px] font-bold text-[#243b64]">
        {value}
      </div>
    </div>
  )
}

export default StatCard
