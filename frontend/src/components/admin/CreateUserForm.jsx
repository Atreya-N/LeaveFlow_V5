function CreateUserForm() {
  return (
    <div className="mb-[25px] rounded-[11px] border border-[#e7ebf1] bg-white p-[25px] shadow-sm">

      <h3 className="mb-5 text-[15px] font-bold text-[#243b64]">
        Create New User
      </h3>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        <div>
          <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
            Username / Employee Number
          </label>

          <input
            type="text"
            placeholder="Enter employee number"
            className="w-full rounded-md border border-[#dce2ea] px-3 py-3 text-[13px] outline-none focus:border-[#243b64]"
          />
        </div>

        <div>
          <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter password"
            className="w-full rounded-md border border-[#dce2ea] px-3 py-3 text-[13px] outline-none focus:border-[#243b64]"
          />
        </div>

        <div>
          <label className="mb-2 block text-[12px] font-semibold text-[#52647a]">
            Role
          </label>

          <div className="relative">
            <select className="w-full appearance-none rounded-md border border-[#dce2ea] bg-white px-3 py-3 pr-10 text-[13px] text-[#46566b] outline-none transition focus:border-[#9aaac0] focus:ring-0">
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
            <select className="w-full appearance-none rounded-md border border-[#dce2ea] bg-white px-3 py-3 pr-10 text-[13px] text-[#46566b] outline-none transition focus:border-[#9aaac0] focus:ring-0">
              <option value="">Select manager</option>
            </select>

            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[12px] text-[#778396]">
              ▼
            </span>
          </div>
        </div>

      </div>

      <button
        type="button"
        className="mt-5 rounded-md bg-[#243b64] px-5 py-3 text-[12px] font-semibold text-white transition hover:bg-[#34517e]"
      >
        Create User
      </button>

    </div>
  )
}

export default CreateUserForm
