import { useEffect, useState } from "react"
import {
  getTeamLeaveRequests,
  updateLeaveDecision,
} from "../../api/manager"

function ManagerLeaveRequests() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [processingId, setProcessingId] = useState(null)

  const formatLeaveType = (leaveType) => {
    return String(leaveType || "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
  }

  const fetchRequests = async () => {
    try {
      const data = await getTeamLeaveRequests()
      setRequests(data)
      setError("")
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  const handleDecision = async (leaveId, status) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${status} this leave request?`
    )

    if (!confirmed) return

    try {
      setProcessingId(leaveId)
      setError("")

      await updateLeaveDecision(leaveId, status)
      await fetchRequests()
    } catch (err) {
      setError(err.message)
    } finally {
      setProcessingId(null)
    }
  }

  return (
    <div
      id="leave-requests"
      className="mb-[30px] overflow-hidden rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm scroll-mt-[95px]"
    >
      <h3
        className="mb-5 text-[15px] font-bold"
        style={{ color: "var(--theme-primary)" }}
      >
        Team Leave Requests
      </h3>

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
          <table className="w-full min-w-[1100px] border-collapse">
            <thead>
              <tr className="bg-[#f3f6fa]">
                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">REQUEST ID</th>
                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">EMPLOYEE</th>
                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">LEAVE TYPE</th>
                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">START DATE</th>
                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">END DATE</th>
                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">STATUS</th>
                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">REASON</th>
                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {requests.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
                    className="px-4 py-6 text-center text-[12px] text-[#8792a2]"
                  >
                    No team leave requests available.
                  </td>
                </tr>
              ) : (
                requests.map((request) => (
                  <tr
                    key={request.id}
                    className="border-b border-[#e7ebf1] hover:bg-[#fafbfd]"
                  >
                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {request.id}
                    </td>

                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {request.employee_id}
                    </td>

                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {formatLeaveType(request.leave_type)}
                    </td>

                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {request.start_date}
                    </td>

                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {request.end_date}
                    </td>

                    <td className="px-4 py-4 text-center text-[12px]">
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

                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {request.reason}
                    </td>

                    <td className="px-4 py-4 text-center">
                      {request.status === "pending" ? (
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleDecision(request.id, "approved")}
                            disabled={processingId === request.id}
                            className="rounded-md bg-[#28764b] px-3 py-2 text-[10px] font-semibold text-white transition hover:bg-[#205e3c] disabled:opacity-50"
                          >
                            {processingId === request.id ? "Processing..." : "Approve"}
                          </button>

                          <button
                            onClick={() => handleDecision(request.id, "rejected")}
                            disabled={processingId === request.id}
                            className="rounded-md bg-[#b54747] px-3 py-2 text-[10px] font-semibold text-white transition hover:bg-[#87313b] disabled:opacity-50"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-[#8792a2]">
                          Processed
                        </span>
                      )}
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

export default ManagerLeaveRequests