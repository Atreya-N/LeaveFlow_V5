
import InputField from "../../components/common/InputField"
import Logo from "../../components/common/Logo"
import { useState } from "react"
import { loginUser } from "../../api/auth"
import { useNavigate } from "react-router-dom"

function Login({ setUser }) {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    employee_id: "",
    password: "",
  })

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setError("")
    setLoading(true)

    try {
      const response = await loginUser(formData)

      setUser(response)

      if (response.role === "admin") {
        navigate("/admin/dashboard")
      } else if (response.role === "manager") {
        navigate("/manager/my-leave")
      } else if (response.role === "employee") {
        navigate("/employee/overview")
      } else {
        setUser(null)
        setError("Unrecognized user role.")
      }
    } catch (error) {
      setError(error.message || "Login failed. Please check your credentials.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-10">
      <div className="mb-8 flex flex-col items-center">
        <Logo />
        <p className="mt-2 text-sm text-slate-500">
          Simplifying leave management
        </p>
      </div>

      <div className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-slate-800">
          Welcome to LeaveFlow
        </h1>

        <p className="mt-2 text-slate-600">
          Sign in to continue
        </p>

        {error && (
          <p className="mt-4 text-sm text-red-600">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <InputField
            label="Employee ID"
            type="text"
            name="employee_id"
            value={formData.employee_id}
            onChange={handleChange}
            placeholder="Enter your Employee ID"
          />

          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
          />

          <div className="flex justify-end">
            <button
              type="button"
              className="text-sm font-medium text-[#4776C5] hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#4776C5] py-3 font-semibold text-white transition hover:bg-[#365FA8] disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-8 border-t border-slate-100 pt-6 text-center">
          <p className="text-sm text-slate-500">
            LeaveFlow · 2026
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
