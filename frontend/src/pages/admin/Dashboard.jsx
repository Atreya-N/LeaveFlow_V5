function Dashboard({ onLogout }) {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <h1 className="text-2xl font-bold text-slate-800">
        Admin Dashboard
      </h1>

      <button
        onClick={onLogout}
        className="mt-6 rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  )
}

export default Dashboard