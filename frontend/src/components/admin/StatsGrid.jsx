import StatCard from "./StatCard"

function StatsGrid() {
  return (
    <div className="mb-[35px] grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="TOTAL EMPLOYEES"
        value="0"
        icon="♙"
      />

      <StatCard
        title="TOTAL MANAGERS"
        value="0"
        icon="♟"
      />

      <StatCard
        title="TOTAL ADMINS"
        value="0"
        icon="⚙"
      />

      <StatCard
        title="TOTAL LEAVE REQUESTS"
        value="0"
        icon="▤"
      />

    </div>
  )
}

export default StatsGrid