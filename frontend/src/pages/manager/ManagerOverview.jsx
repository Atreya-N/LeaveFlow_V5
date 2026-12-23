
import { useEffect, useMemo, useState } from "react"
import {
  CalendarDays,
  ClipboardList,
  CheckCircle,
} from "lucide-react"

import ManagerSidebar from "../../components/manager/ManagerSidebar"
import TopNavbar from "../../components/admin/TopNavbar"
import DashboardFooter from "../../components/admin/DashboardFooter"

import {
  getMyLeaveRequests,
} from "../../api/manager"

function ManagerOverview({ user, onLogout }) {
  const [leaveRequests, setLeaveRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const theme = {
    primary: "#28764b",
    hover: "#205e3c",
    light: "#e4f3e9",
    text: "#2f7a4d",
  }

  const fetchLeaveRequests = async () => {
    try {
      const data = await getMyLeaveRequests()
      setLeaveRequests(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message || "Unable to load leave history")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLeaveRequests()
  }, [])

  const approvedCounts = useMemo(() => {
    const approved = leaveRequests.filter(
      (request) => request.status?.toLowerCase() === "approved"
    )

    return {
      paid: approved.filter(
        (request) => request.leave_type === "paid_leave"
      ).length,
      unpaid: approved.filter(
        (request) => request.leave_type === "unpaid_leave"
      ).length,
      business: approved.filter(
        (request) => request.leave_type === "business_leave"
      ).length,
    }
  }, [leaveRequests])

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return "bg-green-100 text-green-700"
      case "rejected":
        return "bg-red-100 text-red-700"
      default:
        return "bg-amber-100 text-amber-700"
    }
  }

  const getLeaveTypeLabel = (type) => {
    switch (type) {
      case "paid_leave":
        return "Paid Leave"
      case "unpaid_leave":
        return "Unpaid Leave"
      case "business_leave":
        return "Business Leave"
      default:
        return type?.replaceAll("_", " ") || "-"
    }
  }

  const formatDate = (value) => {
    if (!value) return "-"
    return new Date(
      `${value}`.slice(0, 10) + "T00:00:00"
    ).toLocaleDateString()
  }

  const stats = [
    {
      title: "Approved Paid Leaves",
      value: approvedCounts.paid,
      icon: CalendarDays,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Approved Unpaid Leaves",
      value: approvedCounts.unpaid,
      icon: ClipboardList,
      color: "text-indigo-600",
      background: "bg-indigo-50",
    },
    {
      title: "Approved Business Leaves",
      value: approvedCounts.business,
      icon: CheckCircle,
      color: "text-cyan-600",
      background: "bg-cyan-50",
    },
  ]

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
              Manager Overview
            </h1>

            <p className="text-[14px] text-[#778396]">
              View your approved leave statistics and application history.
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
              {error}
            </div>
          )}

          <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon

              return (
                <div
                  key={stat.title}
                  className="rounded-xl border border-[#e8edf3] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[12px] font-medium text-[#778396]">
                        {stat.title}
                      </p>

                      <h2 className="mt-3 text-[29px] font-bold text-[#263445]">
                        {loading ? "—" : stat.value}
                      </h2>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.background}`}>
                      <Icon size={23} className={stat.color} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="overflow-hidden rounded-xl border border-[#e8edf3] bg-white shadow-sm">
            <div className="border-b border-[#edf0f4] px-6 py-5">
              <h2
                className="text-[17px] font-bold"
                style={{ color: "var(--theme-primary)" }}
              >
                Leave History
              </h2>

              <p className="mt-1 text-[13px] text-[#778396]">
                All your submitted leave applications and their statuses.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-[#f8fafc]">
                  <tr className="text-[11px] font-bold uppercase tracking-wide text-[#778396]">
                    <th className="px-6 py-4">Leave Type</th>
                    <th className="px-6 py-4">Start Date</th>
                    <th className="px-6 py-4">End Date</th>
                    <th className="px-6 py-4">Reason</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#edf0f4]">
                  {loading ? (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-6 py-10 text-center text-[13px] text-[#778396]"
                      >
                        Loading leave history...
                      </td>
                    </tr>
                  ) : leaveRequests.length === 0 ? (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-6 py-10 text-center text-[13px] text-[#778396]"
                      >
                        No leave applications found.
                      </td>
                    </tr>
                  ) : (
                    leaveRequests.map((request) => (
                      <tr
                        key={request.id}
                        className="text-[13px] text-[#536174]"
                      >
                        <td className="px-6 py-4 font-semibold text-[#263445]">
                          {getLeaveTypeLabel(request.leave_type)}
                        </td>

                        <td className="px-6 py-4">
                          {formatDate(request.start_date)}
                        </td>

                        <td className="px-6 py-4">
                          {formatDate(request.end_date)}
                        </td>

                        <td className="max-w-[220px] px-6 py-4">
                          {request.reason}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-[11px] font-bold capitalize ${getStatusStyle(request.status)}`}
                          >
                            {request.status || "Pending"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <DashboardFooter />
      </main>
    </div>
  )
}

export default ManagerOverview
