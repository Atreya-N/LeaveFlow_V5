
import { useEffect, useState } from "react"
import { getUsers } from "../../api/admin"

function UsersTable() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers()
        setUsers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const getManagerEmployeeId = (managerId) => {
    const manager = users.find(
      (user) => user.id === managerId
    )

    return manager ? manager.employee_id : "—"
  }

  const filteredUsers = users.filter((user) => {
    const search = searchTerm.toLowerCase().trim()

    if (!search) return true

    const managerEmployeeId = getManagerEmployeeId(
      user.manager_id
    )

    return (
      String(user.id).toLowerCase().includes(search) ||
      String(user.employee_id).toLowerCase().includes(search) ||
      String(user.role).toLowerCase().includes(search) ||
      String(managerEmployeeId).toLowerCase().includes(search)
    )
  })

  return (
    <div className="overflow-hidden rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm">

      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <h3
          className="text-[15px] font-bold"
          style={{ color: "var(--theme-primary)" }}
        >
          Existing Users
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
          Loading users...
        </p>
      )}

      {error && (
        <p className="py-4 text-[13px] text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="w-full overflow-x-auto">
          <table className="w-full table-fixed border-collapse text-left">

            <colgroup>
              <col className="w-[18%]" />
              <col className="w-[22%]" />
              <col className="w-[26%]" />
              <col className="w-[34%]" />
            </colgroup>

            <thead>
              <tr className="bg-[#f3f6fa]">
                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">
                  USER ID
                </th>

                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">
                  USERNAME
                </th>

                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">
                  ROLE
                </th>

                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">
                  ASSIGNED MANAGER
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-4 py-6 text-center text-[12px] text-[#778396]"
                  >
                    {users.length === 0
                      ? "No users found."
                      : "No matching users found."}
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-[#e7ebf1] hover:bg-[#fafbfd]"
                  >
                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {user.id}
                    </td>

                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {user.employee_id}
                    </td>

                    <td className="px-4 py-4 text-center">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase ${
                          user.role === "admin"
                            ? "bg-[#fde8e8] text-[#b54747]"
                            : user.role === "manager"
                            ? "bg-[#e4f3e9] text-[#2f7a4d]"
                            : "bg-[#e3edfc] text-[#3567b7]"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {user.manager_id
                        ? getManagerEmployeeId(user.manager_id)
                        : "—"}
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

export default UsersTable
