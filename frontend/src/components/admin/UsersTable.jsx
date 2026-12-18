function UsersTable() {
  return (
    <div className="overflow-hidden rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm">

      <h3 className="mb-5 text-[15px] font-bold text-[#243b64]">
        Existing Users
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] border-collapse text-left">

          <thead>
            <tr className="bg-[#f3f6fa]">
              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">
                USER ID
              </th>

              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">
                USERNAME
              </th>

              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">
                ROLE
              </th>

              <th className="px-4 py-3 text-[11px] font-bold text-[#52647a]">
                ASSIGNED MANAGER
              </th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b border-[#e7ebf1] hover:bg-[#fafbfd]">
              <td className="px-4 py-4 text-[12px] text-[#46566b]">0001</td>
              <td className="px-4 py-4 text-[12px] text-[#46566b]">Administrator</td>
              <td className="px-4 py-4">
                <span className="rounded-full bg-[#e3edfc] px-3 py-1 text-[10px] font-semibold text-[#3567b7]">
                  ADMIN
                </span>
              </td>
              <td className="px-4 py-4 text-[12px] text-[#46566b]">—</td>
            </tr>

            <tr className="hover:bg-[#fafbfd]">
              <td className="px-4 py-4 text-[12px] text-[#46566b]">—</td>
              <td className="px-4 py-4 text-[12px] text-[#46566b]">No users yet</td>
              <td className="px-4 py-4 text-[12px] text-[#46566b]">—</td>
              <td className="px-4 py-4 text-[12px] text-[#46566b]">—</td>
            </tr>
          </tbody>

        </table>
      </div>

    </div>
  )
}

export default UsersTable