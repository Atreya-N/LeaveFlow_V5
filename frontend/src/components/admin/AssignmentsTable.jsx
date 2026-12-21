function AssignmentsTable() {
  return (
    <div className="overflow-hidden rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm">

      <h3
        className="mb-5 text-[15px] font-bold"
        style={{ color: "var(--theme-primary)" }}
      >
        Employee Manager Assignments
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] border-collapse text-left">

          <thead>
            <tr className="bg-[#f3f6fa]">
              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">
                EMPLOYEE ID
              </th>

              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">
                EMPLOYEE USERNAME
              </th>

              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">
                MANAGER ID
              </th>

              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">
                MANAGER USERNAME
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td colSpan="4" className="px-4 py-6 text-center text-[12px] text-[#8792a2]">
                No manager assignments available.
              </td>
            </tr>
          </tbody>

        </table>
      </div>

    </div>
  )
}

export default AssignmentsTable
