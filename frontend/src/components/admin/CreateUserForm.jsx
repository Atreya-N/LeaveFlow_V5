import { useEffect, useState } from "react"
import { createUser, getManagers } from "../../api/admin"

function CreateUserForm() {
  const [employeeId, setEmployeeId] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("")
  const [managerId, setManagerId] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [managers, setManagers] = useState([])
  const [managerError, setManagerError] = useState("")

  useEffect(() => {
    const fetchManagers = async () => {
      try {
        const data = await getManagers()
        setManagers(data)
      } catch (err) {
        setManagerError(err.message)
      }
    }

    fetchManagers()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()

    setMessage("")
    setError("")

    try {
      const userData = {
        employee_id: employeeId,
        password,
        role,
        manager_id: managerId ? Number(managerId) : null,
      }

      const data = await createUser(userData)

      setMessage(data.message)

      setEmployeeId("")
      setPassword("")
      setRole("")
      setManagerId("")
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-[25px] rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm"
    >
      <h3
        className="mb-5 text-[15px] font-bold"
        style={{ color: "var(--theme-primary)" }}
      >
        Create New User
      </h3>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        <div>
          <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
            Username / Employee Number
          </label>
          <input
            type="text"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            placeholder="Enter employee number"
            required
            className="w-full rounded-md border border-[#dce2ea] px-3 py-3 text-[13px] outline-none focus:border-[#243b64]"
          />
        </div>

        <div>
          <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
            className="w-full rounded-md border border-[#dce2ea] px-3 py-3 text-[13px] outline-none focus:border-[#243b64]"
          />
        </div>

        <div>
          <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
            Role
          </label>
          <div className="relative">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
              className="w-full appearance-none rounded-md border border-[#dce2ea] bg-white px-3 py-3 pr-10 text-[13px] text-[#46566b] outline-none transition focus:border-[#9aaac0]"
            >
              <option value="">Select role</option>
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[12px] text-[#778396]">
              ▼
            </span>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
            Assign Manager
          </label>
          <div className="relative">
            <select
              value={managerId}
              onChange={(e) => setManagerId(e.target.value)}
              className="w-full appearance-none rounded-md border border-[#dce2ea] bg-white px-3 py-3 pr-10 text-[13px] text-[#46566b] outline-none transition focus:border-[#9aaac0]"
            >
              <option value="">Select manager</option>

              {managers.map((manager) => (
                <option key={manager.id} value={manager.id}>
                  {manager.employee_id}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[12px] text-[#778396]">
              ▼
            </span>
          </div>

          {managerError && (
            <p className="mt-2 text-xs text-red-600">{managerError}</p>
          )}
        </div>

      </div>

      {message && (
        <p className="mt-4 text-sm text-green-600">{message}</p>
      )}

      {error && (
        <p className="mt-4 text-sm text-red-600">{error}</p>
      )}

      <button
        type="submit"
        className="mt-5 rounded-md px-5 py-3 text-[12px] font-semibold text-white transition"
        style={{
          backgroundColor: "var(--theme-primary)",
        }}
      >
        Create User
      </button>
    </form>
  )
}

export default CreateUserForm
