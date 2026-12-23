import { useEffect, useState } from "react"
import {
  CalendarDays,
  Send,
} from "lucide-react"

import ManagerSidebar from "../../components/manager/ManagerSidebar"
import TopNavbar from "../../components/admin/TopNavbar"
import DashboardFooter from "../../components/admin/DashboardFooter"

import {
  applyForLeave,
  getMyPaidLeaveBalance,
} from "../../api/manager"

function ManagerApplyLeave({ user, onLogout }) {
  const [balanceLoading, setBalanceLoading] = useState(true)
  const [paidLeaveBalance, setPaidLeaveBalance] = useState(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    leave_type: "paid_leave",
    start_date: "",
    end_date: "",
    reason: "",
  })

  const theme = {
    primary: "#28764b",
    hover: "#205e3c",
    light: "#e4f3e9",
    text: "#2f7a4d",
  }

  const fetchPaidLeaveBalance = async () => {
    try {
      const data = await getMyPaidLeaveBalance()
      setPaidLeaveBalance(data.paid_leave_balance)
    } catch (err) {
      setError(err.message || "Unable to load paid leave balance")
    } finally {
      setBalanceLoading(false)
    }
  }

  useEffect(() => {
    fetchPaidLeaveBalance()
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

    setError("")
    setSuccess("")

    if (formData.end_date < formData.start_date) {
      setError("End date cannot be earlier than start date.")
      return
    }

    if (formData.leave_type === "paid_leave") {
      if (balanceLoading || paidLeaveBalance === null) {
        setError("Unable to verify your paid leave balance. Please try again.")
        return
      }

      if (formData.start_date && formData.end_date) {
        const start = new Date(`${formData.start_date}T00:00:00`)
        const end = new Date(`${formData.end_date}T00:00:00`)

        const requestedDays =
          Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1

        if (requestedDays > paidLeaveBalance) {
          setError(
            `Your current paid leave balance is ${paidLeaveBalance} days.`
          )
          return
        }
      }
    }

    try {
      setSubmitting(true)

      await applyForLeave(formData)

      setSuccess("Your leave application has been submitted successfully.")

      setFormData({
        leave_type: "paid_leave",
        start_date: "",
        end_date: "",
        reason: "",
      })

      if (formData.leave_type === "paid_leave") {
        await fetchPaidLeaveBalance()
      }
    } catch (err) {
      setError(err.message || "Unable to submit leave application")
    } finally {
      setSubmitting(false)
    }
  }

  const balanceColor =
    balanceLoading || paidLeaveBalance === null
      ? {
          border: "border-green-100",
          background: "bg-green-50",
          icon: "text-green-600",
          text: "text-green-700",
        }
      : paidLeaveBalance > 7
        ? {
            border: "border-green-200",
            background: "bg-green-50",
            icon: "text-green-600",
            text: "text-green-700",
          }
        : paidLeaveBalance >= 4
          ? {
              border: "border-yellow-200",
              background: "bg-yellow-50",
              icon: "text-yellow-600",
              text: "text-yellow-700",
            }
          : {
              border: "border-red-200",
              background: "bg-red-50",
              icon: "text-red-600",
              text: "text-red-700",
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
          <div className="mb-[30px] text-center">
            <h1
              className="mb-[9px] text-[27px] font-bold"
              style={{ color: "var(--theme-primary)" }}
            >
              Apply for Leave
            </h1>

            <p className="text-[14px] text-[#778396]">
              Submit a new leave application.
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-[13px] font-medium text-green-700">
              {success}
            </div>
          )}

          <div className="flex w-full justify-center">
            <div className="w-full max-w-[1000px] rounded-xl border border-[#e8edf3] bg-white p-7 shadow-sm">
              <div className="mb-7">
                <h2
                  className="text-[17px] font-bold"
                  style={{ color: "var(--theme-primary)" }}
                >
                  Leave Application Form
                </h2>

                <p className="mt-1 text-[13px] text-[#778396]">
                  Enter the details of the leave you wish to apply for.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[13px] font-semibold text-[#536174]">
                      Leave Type
                    </label>

                    <div className="relative">
                      <select
                        name="leave_type"
                        value={formData.leave_type}
                        onChange={handleChange}
                        required
                        className="w-full appearance-none rounded-lg border border-[#dce3eb] bg-white px-4 py-3 pr-10 text-[13px] text-[#354357] outline-none transition focus:border-[var(--theme-primary)] focus:ring-2 focus:ring-[var(--theme-primary)]/20"
                      >
                        <option value="paid_leave">Paid Leave</option>
                        <option value="unpaid_leave">Unpaid Leave</option>
                        <option value="business_leave">Business Leave</option>
                      </select>

                      <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#536174]">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-[13px] font-semibold text-[#536174]">
                      Paid Leave Balance
                    </label>

                    <div
                      className={`flex items-center gap-3 rounded-lg border px-4 py-[11px] ${balanceColor.border} ${balanceColor.background}`}
                    >
                      <CalendarDays
                        size={19}
                        className={balanceColor.icon}
                      />

                      <span className={`text-[14px] font-bold ${balanceColor.text}`}>
                        {balanceLoading
                          ? "Loading..."
                          : paidLeaveBalance !== null
                            ? `${paidLeaveBalance} days`
                            : "Unavailable"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[13px] font-semibold text-[#536174]">
                      Start Date
                    </label>

                    <input
                      type="date"
                      name="start_date"
                      value={formData.start_date}
                      onChange={handleChange}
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
                      min={formData.start_date || undefined}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-[#dce3eb] bg-white px-4 py-3 text-[13px] text-[#354357] outline-none transition focus:border-[var(--theme-primary)] focus:ring-2 focus:ring-[var(--theme-primary)]/20"
                    />
                  </div>
                </div>

                <div className="mb-7">
                  <label className="mb-2 block text-[13px] font-semibold text-[#536174]">
                    Reason
                  </label>

                  <textarea
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder="Enter the reason for your leave application..."
                    className="w-full resize-y rounded-lg border border-[#dce3eb] bg-white px-4 py-3 text-[13px] text-[#354357] outline-none transition placeholder:text-[#8792a2] focus:border-[var(--theme-primary)] focus:ring-2 focus:ring-[var(--theme-primary)]/20"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting || balanceLoading}
                  className="flex items-center gap-2 rounded-lg px-6 py-3 text-[13px] font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.backgroundColor =
                      "var(--theme-hover)"
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.backgroundColor =
                      "var(--theme-primary)"
                  }}
                >
                  <Send size={16} />
                  {submitting ? "Submitting..." : "Submit Leave Application"}
                </button>
              </form>
            </div>
          </div>
        </div>

        <DashboardFooter />
      </main>
    </div>
  )
}

export default ManagerApplyLeave