
import { useEffect, useState } from "react"
import {
  getUsers,
  getManagers,
  updateManagerAssignment,
} from "../../api/admin"

function ManagerAssignmentManagement() {
  const [users, setUsers] = useState([])
  const [managers, setManagers] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedManagers, setSelectedManagers] = useState({})
  const [loading, setLoading] = useState(true)
  const [savingUser, setSavingUser] = useState(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const fetchData = async () => {
    try {
      setLoading(true)
      setError("")

      const [userData, managerData] = await Promise.all([
        getUsers(),
        getManagers(),
      ])

      const assignableUsers = userData.filter(
        (user) => ["employee", "manager"].includes(user.role)
      )

      setUsers(assignableUsers)
      setManagers(managerData)

      const initialSelections = {}

      assignableUsers.forEach((user) => {
        initialSelections[user.id] = user.manager_id
          ? String(user.manager_id)
          : ""
      })

      setSelectedManagers(initialSelections)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const filteredUsers = users.filter((user) => {
    const search = searchTerm.toLowerCase().trim()

    if (!search) return true

    const manager = managers.find(
      (item) => item.id === user.manager_id
    )

    return (
      user.employee_id.toLowerCase().includes(search) ||
      user.role.toLowerCase().includes(search) ||
      String(manager?.employee_id || "").toLowerCase().includes(search)
    )
  })

  const handleSave = async (userId) => {
    setError("")
    setSuccess("")

    const selectedManager = selectedManagers[userId]
    const managerId = selectedManager
      ? Number(selectedManager)
      : null

    try {
      setSavingUser(userId)

      await updateManagerAssignment(userId, managerId)

      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user.id === userId
            ? { ...user, manager_id: managerId }
            : user
        )
      )

      setSuccess("Manager assignment updated successfully.")
    } catch (err) {
      setError(err.message)
    } finally {
      setSavingUser(null)
    }
  }

  return (
    <section className="mt-[25px] mb-[35px] rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm">
      <div className="mb-5">
        <h3
          className="mb-1 text-[15px] font-bold"
          style={{ color: "var(--theme-primary)" }}
        >
          Manager Assignments
        </h3>

        <p className="text-[12px] text-[#8792a2]">
          Assign, change or remove managers for existing employees and managers.
        </p>
      </div>

      <div className="mb-5">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search employee or manager ID..."
          className="w-full max-w-[350px] rounded-[7px] border border-[#dce2ea] px-4 py-[11px] text-[12px] text-[#46566b] outline-none focus:border-[var(--theme-primary)]"
        />
      </div>

      {loading && (
        <p className="py-4 text-[13px] text-[#52647a]">
          Loading assignments...
        </p>
      )}

      {error && (
        <p className="mb-4 text-[12px] text-red-600">
          {error}
        </p>
      )}

      {success && (
        <p className="mb-4 text-[12px] text-green-700">
          {success}
        </p>
      )}

      {!loading && (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[750px] border-collapse text-left">
            <thead>
              <tr className="bg-[#f3f6fa]">
                <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">
                  EMPLOYEE / MANAGER ID
                </th>

                <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">
                  ROLE
                </th>

                <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">
                  ASSIGNED MANAGER
                </th>

                <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">
                  ACTION
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-4 py-6 text-center text-[12px] text-[#8792a2]"
                  >
                    No matching users found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-[#e7ebf1] hover:bg-[#fafbfd]"
                  >
                    <td className="px-4 py-4 text-[12px] text-[#46566b]">
                      {user.employee_id}
                    </td>

                    <td className="px-4 py-4 text-[12px] capitalize text-[#46566b]">
                      {user.role}
                    </td>

                    <td className="px-4 py-4">
                      <div className="relative w-full max-w-[220px]">
                        <select
                          value={selectedManagers[user.id] ?? ""}
                          onChange={(e) =>
                            setSelectedManagers((previous) => ({
                              ...previous,
                              [user.id]: e.target.value,
                            }))
                          }
                          className="w-full cursor-pointer appearance-none rounded-lg border border-[#dce2ea] bg-[#f8fafc] px-4 py-3 pr-10 text-[13px] text-[#46566b] outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-2 focus:ring-[var(--theme-light)]"
                        >
                          <option value="">No manager assigned</option>

                          {managers
                            .filter((manager) => manager.id !== user.id)
                            .map((manager) => (
                              <option
                                key={manager.id}
                                value={manager.id}
                              >
                                {manager.employee_id}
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
                    </td>

                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => handleSave(user.id)}
                        disabled={savingUser === user.id}
                        className="rounded-[6px] px-4 py-[9px] text-[11px] font-semibold text-white transition disabled:opacity-50"
                        style={{
                          backgroundColor: "var(--theme-primary)",
                        }}
                      >
                        {savingUser === user.id ? "Saving..." : "Save"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default ManagerAssignmentManagement
