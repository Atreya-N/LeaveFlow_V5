import { useState } from "react"

const API_BASE_URL = "http://localhost:8000"

function ManagerApplyLeave() {
  const [formData, setFormData] = useState({
    leave_type: "annual",
    start_date: "",
    end_date: "",
    reason: "",
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setLoading(true)
    setMessage("")
    setError("")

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
        leave_type: "annual",
        start_date: "",
        end_date: "",
        reason: "",
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      id="apply-leave"
      className="mb-[30px] rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm scroll-mt-[95px]"
    >
      <h3
        className="mb-5 text-[15px] font-bold"
        style={{ color: "var(--theme-primary)" }}
      >
        Apply for Leave
      </h3>

      {message && (
        <p className="mb-4 text-[13px] text-green-700">{message}</p>
      )}

      {error && (
        <p className="mb-4 text-[13px] text-red-600">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
            Leave Type
          </label>

          <select
            name="leave_type"
            value={formData.leave_type}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-[#dce2ea] px-3 py-3 text-[13px] outline-none"
          >
            <option value="annual">Annual Leave</option>
            <option value="sick">Sick Leave</option>
            <option value="personal">Personal Leave</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
            Start Date
          </label>

          <input
            type="date"
            name="start_date"
            value={formData.start_date}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-[#dce2ea] px-3 py-3 text-[13px] outline-none"
          />
        </div>

        <div>
          <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
            End Date
          </label>

          <input
            type="date"
            name="end_date"
            value={formData.end_date}
            onChange={handleChange}
            min={formData.start_date || undefined}
            required
            className="w-full rounded-md border border-[#dce2ea] px-3 py-3 text-[13px] outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
            Reason
          </label>

          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            required
            rows="4"
            placeholder="Enter the reason for your leave..."
            className="w-full rounded-md border border-[#dce2ea] px-3 py-3 text-[13px] outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="rounded-md px-6 py-3 text-[12px] font-semibold text-white transition disabled:opacity-50"
            style={{ backgroundColor: "var(--theme-primary)" }}
          >
            {loading ? "Submitting..." : "Submit Leave Application"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ManagerApplyLeave
