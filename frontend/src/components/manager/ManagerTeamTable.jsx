import { useEffect, useState } from "react"
import { getManagerTeam } from "../../api/manager"

function ManagerTeamTable() {
  const [team, setTeam] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const data = await getManagerTeam()
        setTeam(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchTeam()
  }, [])

  const getRoleStyle = (role) => {
    switch (role?.toLowerCase()) {
      case "employee":
        return "bg-blue-100 text-blue-700"
      case "manager":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-600"
    }
  }

  return (
    <div
      id="team"
      className="mb-[30px] overflow-hidden rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm scroll-mt-[95px]"
    >
      <h3
        className="mb-5 text-[15px] font-bold"
        style={{ color: "var(--theme-primary)" }}
      >
        My Team
      </h3>

      {loading && (
        <p className="py-4 text-[13px] text-[#52647a]">
          Loading team members...
        </p>
      )}

      {error && (
        <p className="py-4 text-[13px] text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse table-fixed">
            <thead>
              <tr className="bg-[#f3f6fa]">
                <th className="w-1/2 px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">
                  EMPLOYEE ID
                </th>
                <th className="w-1/2 px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">
                  ROLE
                </th>
              </tr>
            </thead>

            <tbody>
              {team.length === 0 ? (
                <tr>
                  <td
                    colSpan="2"
                    className="px-4 py-6 text-center text-[12px] text-[#8792a2]"
                  >
                    No team members assigned yet.
                  </td>
                </tr>
              ) : (
                team.map((employee) => (
                  <tr
                    key={employee.id}
                    className="border-b border-[#e7ebf1] hover:bg-[#fafbfd]"
                  >
                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {employee.employee_id}
                    </td>

                    <td className="px-4 py-4 text-center">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold capitalize ${getRoleStyle(employee.role)}`}
                      >
                        {employee.role}
                      </span>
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

export default ManagerTeamTable