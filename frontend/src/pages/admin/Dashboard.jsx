function Dashboard({ onLogout }) {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <h1 className="text-2xl font-bold text-slate-800">
        Admin Dashboard
      </h1>
      <br/>
      <br/>
      <h1 className="text-1xl text-slate-500">
        My Leaves
      </h1>

      <button
        onClick={onLogout}
        className="mt-180 rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-blue-700"
      >
        Logout
      </button>
    </div>
  )
}

export default Dashboard