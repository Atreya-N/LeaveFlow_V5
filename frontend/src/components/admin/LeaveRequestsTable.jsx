function LeaveRequestsTable() {
  return (
    <div className="overflow-hidden rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm">

      <h3
        className="mb-5 text-[15px] font-bold"
        style={{ color: "var(--theme-primary)" }}
      >
        All Leave Requests
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[950px] border-collapse text-left">

          <thead>
            <tr className="bg-[#f3f6fa]">
              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">REQUEST ID</th>
              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">EMPLOYEE</th>
              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">LEAVE TYPE</th>
              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">START DATE</th>
              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">END DATE</th>
              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">STATUS</th>
              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">MANAGER REMARKS</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b border-[#e7ebf1] hover:bg-[#fafbfd]">
              <td colSpan="7" className="px-4 py-6 text-center text-[12px] text-[#8792a2]">
                No leave requests available.
              </td>
            </tr>
          </tbody>

        </table>
      </div>

    </div>
  )
}

export default LeaveRequestsTable
