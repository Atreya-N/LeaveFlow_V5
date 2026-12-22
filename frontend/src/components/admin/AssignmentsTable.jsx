import { useEffect, useState } from "react"
import { getManagerAssignments } from "../../api/admin"

function AssignmentsTable() {
  const [assignments, setAssignments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const data = await getManagerAssignments()
        setAssignments(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchAssignments()
  }, [])

  return (
    <div className="overflow-hidden rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm">

      <h3
        className="mb-5 text-[15px] font-bold"
        style={{ color: "var(--theme-primary)" }}
      >
        Employee Manager Assignments
      </h3>

      {loading && (
        <p className="py-4 text-[13px] text-[#52647a]">
          Loading assignments...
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
              <col className="w-[20%]" />
              <col className="w-[30%]" />
              <col className="w-[20%]" />
              <col className="w-[30%]" />
            </colgroup>

            <thead>
              <tr className="bg-[#f3f6fa]">
                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">
                  EMPLOYEE ID
                </th>

                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">
                  EMPLOYEE USERNAME
                </th>

                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">
                  MANAGER ID
                </th>

                <th className="px-4 py-3 text-center text-[11px] font-bold text-[#52647a]">
                  MANAGER USERNAME
                </th>
              </tr>
            </thead>

            <tbody>
              {assignments.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-4 py-6 text-center text-[12px] text-[#8792a2]"
                  >
                    No manager assignments available.
                  </td>
                </tr>
              ) : (
                assignments.map((assignment) => (
                  <tr
                    key={assignment.employee_id}
                    className="border-b border-[#e7ebf1] hover:bg-[#fafbfd]"
                  >
                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {assignment.employee_id}
                    </td>

                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {assignment.employee_number}
                    </td>

                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {assignment.manager_id}
                    </td>

                    <td className="px-4 py-4 text-center text-[12px] text-[#46566b]">
                      {assignment.manager_number}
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

export default AssignmentsTable
