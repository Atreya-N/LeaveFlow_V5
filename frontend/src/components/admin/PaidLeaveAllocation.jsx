
import { useEffect, useState } from "react"
import { getUsers, allocatePaidLeave } from "../../api/admin"

function PaidLeaveAllocation() {
  const [users, setUsers] = useState([])
  const [selectedUser, setSelectedUser] = useState("")
  const [days, setDays] = useState("")
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers()
        setUsers(
          data.filter(
            (user) =>
              user.role === "employee" || user.role === "manager"
          )
        )
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const selectedEmployee = users.find(
    (user) => String(user.id) === selectedUser
  )

  const handleAllocation = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!selectedUser) {
      setError("Please select an employee or manager.")
      return
    }

    if (!Number.isInteger(Number(days)) || Number(days) <= 0) {
      setError("Enter a valid number of paid leave days.")
      return
    }

    try {
      setSaving(true)

      const result = await allocatePaidLeave(
        selectedUser,
        Number(days)
      )

      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user.id === Number(selectedUser)
            ? {
                ...user,
                paid_leave_balance: result.paid_leave_balance,
              }
            : user
        )
      )

      setSuccess(
        `${result.allocated_days} days allocated successfully. New balance: ${result.paid_leave_balance} days.`
      )

      setDays("")
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="mt-[25px] mb-[35px] rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm">
      <div className="mb-5">
        <h3
          className="mb-1 text-[15px] font-bold"
          style={{ color: "var(--theme-primary)" }}
        >
          Paid Leave Allocation
        </h3>

        <p className="text-[12px] text-[#8792a2]">
          Add paid leave days to an employee's or manager's existing balance.
        </p>
      </div>

      {loading ? (
        <p className="py-3 text-[13px] text-[#52647a]">
          Loading users...
        </p>
      ) : (
        <form
          onSubmit={handleAllocation}
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          <div>
            <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
              Select Employee / Manager
            </label>

            <div className="relative">
              <select
                value={selectedUser}
                onChange={(e) => {
                  setSelectedUser(e.target.value)
                  setError("")
                  setSuccess("")
                }}
                className="w-full cursor-pointer appearance-none rounded-lg border border-[#dce2ea] bg-[#f8fafc] px-4 py-3 pr-10 text-[13px] text-[#46566b] outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-2 focus:ring-[var(--theme-light)]"
              >
                <option value="">Choose employee or manager</option>

                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.employee_id} ({user.role})
                  </option>
                ))}
              </select>

              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#778396]">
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
              </span>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
              Current Paid Leave Balance
            </label>

            <div className="rounded-[7px] border border-[#e7ebf1] bg-[#f7f9fc] px-3 py-[11px] text-[12px] font-semibold text-[#46566b]">
              {selectedEmployee
                ? `${selectedEmployee.paid_leave_balance ?? 0} days`
                : "Select a user"}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
              Additional Days
            </label>

            <input
              type="number"
              min="1"
              step="1"
              value={days}
              onChange={(e) => {
                setDays(e.target.value)
                setError("")
                setSuccess("")
              }}
              placeholder="Enter number of days"
              className="w-full rounded-[7px] border border-[#dce2ea] px-3 py-[11px] text-[12px] text-[#46566b] outline-none focus:border-[var(--theme-primary)]"
            />
          </div>

          <div className="md:col-span-3">
            {error && (
              <p className="mb-3 text-[12px] text-red-600">
                {error}
              </p>
            )}

            {success && (
              <p className="mb-3 text-[12px] text-green-700">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={saving || !selectedUser || !days}
              className="rounded-[7px] px-6 py-3 text-[12px] font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50"
              style={{ backgroundColor: "var(--theme-primary)" }}
            >
              {saving ? "Allocating..." : "Allocate Paid Leave"}
            </button>
          </div>
        </form>
      )}
    </section>
  )
}

export default PaidLeaveAllocation
