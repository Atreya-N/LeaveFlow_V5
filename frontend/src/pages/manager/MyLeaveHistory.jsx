
import { useEffect, useState } from "react"

import ManagerSidebar from "../../components/manager/ManagerSidebar"
import TopNavbar from "../../components/admin/TopNavbar"
import DashboardFooter from "../../components/admin/DashboardFooter"

import { getMyLeaveRequests } from "../../api/manager"

const API_BASE_URL = "http://localhost:8000"

function MyLeaveHistory({ user, onLogout }) {
  const [leaveRequests, setLeaveRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [formData, setFormData] = useState({
    leave_type: "paid_leave",
    start_date: "",
    end_date: "",
    reason: "",
  })

  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState("")
  const [formError, setFormError] = useState("")

  const theme = {
    primary: "#28764b",
    hover: "#205e3c",
    light: "#e4f3e9",
    text: "#2f7a4d",
  }

  const fetchLeaveHistory = async () => {
    try {
      setError("")
      const data = await getMyLeaveRequests()
      setLeaveRequests(data)
    } catch (err) {
      setError(err.message || "Unable to load your leave history")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLeaveHistory()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setSubmitting(true)
    setMessage("")
    setFormError("")

    try {
      const response = await fetch(`${API_BASE_URL}/leave/apply/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || "Unable to submit leave application")
      }

      setMessage("Leave application submitted successfully.")

      setFormData({
        leave_type: "paid_leave",
        start_date: "",
        end_date: "",
        reason: "",
      })

      await fetchLeaveHistory()
    } catch (err) {
      setFormError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const formatDate = (dateValue) => {
    if (!dateValue) return "-"
    return new Date(`${dateValue}T00:00:00`).toLocaleDateString()
  }

  const formatLeaveType = (leaveType) => {
    return String(leaveType || "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
  }

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return "bg-green-100 text-green-700"
      case "rejected":
        return "bg-red-100 text-red-700"
      case "pending":
        return "bg-yellow-100 text-yellow-700"
      default:
        return "bg-gray-100 text-gray-600"
    }
  }

  return (
    <div
      className="min-h-screen bg-[#f4f6fa] text-[#263445]"
      style={{
        "--theme-primary": theme.primary,
        "--theme-hover": theme.hover,
        "--theme-light": theme.light,
        "--theme-text": theme.text,
      }}
    >
      <ManagerSidebar user={user} onLogout={onLogout} />

      <main className="ml-[255px] flex min-h-screen flex-col">
        <TopNavbar user={user} />

        <div className="mx-auto w-full max-w-[1550px] flex-1 px-[4%] py-[35px]">
          <div className="mb-[30px]">
            <h1
              className="mb-[9px] text-[27px] font-bold"
              style={{ color: "var(--theme-primary)" }}
            >
              My Leaves
            </h1>

            <p className="text-[14px] text-[#778396]">
              Apply for leave and track the status of your applications.
            </p>
          </div>

          <div className="mb-[30px] rounded-xl border border-[#e8edf3] bg-white p-[25px] shadow-sm">
            <h2
              className="mb-5 text-[17px] font-bold"
              style={{ color: "var(--theme-primary)" }}
            >
              Apply for Leave
            </h2>

            {message && (
              <p className="mb-4 text-[13px] font-medium text-green-700">
                {message}
              </p>
            )}

            {formError && (
              <p className="mb-4 text-[13px] font-medium text-red-700">
                {formError}
              </p>
            )}

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-5 md:grid-cols-2"
            >
              <div>
                <label className="mb-2 block text-[13px] font-semibold text-[#536174]">
                  Leave Type
                </label>

                <select
                  name="leave_type"
                  value={formData.leave_type}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-[#dce3eb] bg-white px-4 py-3 text-[13px] text-[#354357] outline-none transition focus:border-[var(--theme-primary)] focus:ring-2 focus:ring-[var(--theme-primary)]/20"
                >
                  <option value="paid_leave">Paid Leave</option>
                  <option value="unpaid_leave">Unpaid Leave</option>
                  <option value="business_leave">Business Leave</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-semibold text-[#536174]">
                  Start Date
                </label>

                <input
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                  className="w-full rounded-lg border border-[#dce3eb] bg-white px-4 py-3 text-[13px] text-[#354357] outline-none transition focus:border-[var(--theme-primary)] focus:ring-2 focus:ring-[var(--theme-primary)]/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-semibold text-[#536174]">
                  End Date
                </label>

                <input
                  type="date"
                  name="end_date"
                  value={formData.end_date}
                  onChange={handleChange}
                  min={
                    formData.start_date ||
                    new Date().toISOString().split("T")[0]
                  }
                  required
                  className="w-full rounded-lg border border-[#dce3eb] bg-white px-4 py-3 text-[13px] text-[#354357] outline-none transition focus:border-[var(--theme-primary)] focus:ring-2 focus:ring-[var(--theme-primary)]/20"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-[13px] font-semibold text-[#536174]">
                  Reason
                </label>

                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Enter the reason for your leave..."
                  className="w-full rounded-lg border border-[#dce3eb] bg-white px-4 py-3 text-[13px] text-[#354357] outline-none transition placeholder:text-[#8792a2] focus:border-[var(--theme-primary)] focus:ring-2 focus:ring-[var(--theme-primary)]/20"
                />
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-lg px-6 py-3 text-[13px] font-semibold text-white transition hover:bg-[var(--theme-hover)] disabled:cursor-not-allowed disabled:opacity-50"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                >
                  {submitting ? "Submitting..." : "Submit Leave Application"}
                </button>
              </div>
            </form>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#e8edf3] bg-white shadow-sm">
            <div className="border-b border-[#edf0f4] px-6 py-5">
              <h2
                className="text-[17px] font-bold"
                style={{ color: "var(--theme-primary)" }}
              >
                My Leave History
              </h2>
            </div>

            {loading ? (
              <div className="px-6 py-10 text-center text-[13px] text-[#778396]">
                Loading leave history...
              </div>
            ) : error ? (
              <div className="px-6 py-10 text-center text-[13px] text-red-700">
                {error}
              </div>
            ) : leaveRequests.length === 0 ? (
              <div className="px-6 py-10 text-center text-[13px] text-[#778396]">
                You have not submitted any leave applications yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-center">
                  <thead className="bg-[#f8fafc]">
                    <tr className="text-[11px] font-bold uppercase tracking-wide text-[#778396]">
                      <th className="px-4 py-4">Request ID</th>
                      <th className="px-4 py-4">Leave Type</th>
                      <th className="px-4 py-4">Start Date</th>
                      <th className="px-4 py-4">End Date</th>
                      <th className="px-4 py-4">Reason</th>
                      <th className="px-4 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {leaveRequests.map((request) => (
                      <tr
                        key={request.id}
                        className="border-t border-[#edf0f4] text-[13px] text-[#536174]"
                      >
                        <td className="px-4 py-4 font-semibold text-[#263445]">
                          #{request.id}
                        </td>

                        <td className="px-4 py-4">
                          {formatLeaveType(request.leave_type)}
                        </td>

                        <td className="px-4 py-4">
                          {formatDate(request.start_date)}
                        </td>

                        <td className="px-4 py-4">
                          {formatDate(request.end_date)}
                        </td>

                        <td className="max-w-[250px] px-4 py-4">
                          {request.reason}
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-[11px] font-bold capitalize ${getStatusStyle(request.status)}`}
                          >
                            {request.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <DashboardFooter />
      </main>
    </div>
  )
}

export default MyLeaveHistory
