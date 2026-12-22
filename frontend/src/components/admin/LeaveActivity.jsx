import LeaveRequestsTable from "./LeaveRequestsTable"

function LeaveActivity() {
  return (
    <section
      id="leave-activity"
      className="mb-[35px]"
    >
      <div className="mb-8">
        <h2
          className="mb-1 text-[19px] font-bold"
          style={{ color: "var(--theme-primary)" }}
        >
          Leave Activity
        </h2>

        <p className="text-[12px] text-[#8792a2]">
          View and monitor employee and manager leave requests across the organisation.
        </p>

        <LeaveRequestsTable />
      </div>
    </section>
  )
}

export default LeaveActivity