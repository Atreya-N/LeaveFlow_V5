import { useEffect, useState } from "react"
import { getAllLeaveRequests } from "../../api/admin"

function LeaveRequestsTable() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const data = await getAllLeaveRequests()
        setRequests(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchRequests()
  }, [])

  const formatLeaveType = (leaveType) => {
    return String(leaveType || "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
  }

  const filteredRequests = requests.filter((request) => {
    const search = searchTerm.toLowerCase().trim()

    if (!search) return true

    return (
      String(request.employee_id || "").toLowerCase().includes(search) ||
      String(request.manager_employee_id || "").toLowerCase().includes(search) ||
      String(request.manager_id || "").toLowerCase().includes(search) ||
      String(request.leave_type || "").replace(/_/g, " ").toLowerCase().includes(search) ||
      String(request.status || "").toLowerCase().includes(search)
    )
  })

  return (
    <div className="overflow-hidden rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm">

      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <h3
          className="text-[15px] font-bold"
          style={{ color: "var(--theme-primary)" }}
        >
          All Leave Requests
        </h3>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search employee or manager ID..."
          className="w-full max-w-[300px] rounded-[7px] border border-[#dce2ea] px-4 py-[10px] text-[12px] text-[#46566b] outline-none transition focus:border-[var(--theme-primary)]"
        />
      </div>

      {loading && (
        <p className="py-4 text-[13px] text-[#52647a]">
          Loading leave requests...
        </p>
      )}

      {error && (
        <p className="py-4 text-[13px] text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[950px] border-collapse text-left">

            <thead>
              <tr className="bg-[#f3f6fa]">
                <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">REQUEST ID</th>
                <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">EMPLOYEE</th>
                <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">LEAVE TYPE</th>
                <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">START DATE</th>
                <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">END DATE</th>
                <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">STATUS</th>
                <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">REASON</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="px-4 py-6 text-center text-[12px] text-[#8792a2]"
                  >
                    {requests.length === 0
                      ? "No leave requests available."
                      : "No matching leave requests found."}
                  </td>
                </tr>
              ) : (
                filteredRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="border-b border-[#e7ebf1] hover:bg-[#fafbfd]"
                  >
                    <td className="px-4 py-4 text-[12px] text-[#46566b]">
                      {request.id}
                    </td>

                    <td className="px-4 py-4 text-[12px] text-[#46566b]">
                      {request.employee_id}
                    </td>

                    <td className="px-4 py-4 text-[12px] text-[#46566b]">
                      {formatLeaveType(request.leave_type)}
                    </td>

                    <td className="px-4 py-4 text-[12px] text-[#46566b]">
                      {request.start_date}
                    </td>

                    <td className="px-4 py-4 text-[12px] text-[#46566b]">
                      {request.end_date}
                    </td>

                    <td className="px-4 py-4 text-[12px]">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase ${
                          request.status === "approved"
                            ? "bg-[#e4f3e9] text-[#2f7a4d]"
                            : request.status === "rejected"
                            ? "bg-[#fde8e8] text-[#b54747]"
                            : "bg-[#fff3dc] text-[#a66b16]"
                        }`}
                      >
                        {request.status}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-[12px] text-[#46566b]">
                      {request.reason}
                    </td>
                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>
      )}

    </div>
  )
}

export default LeaveRequestsTable