import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

function InputField({ label, type = "text", placeholder, name, value, onChange }) {
    const [showPassword, setShowPassword] = useState(false)
    return (
        <div className = "w-full">
            <label className = "mb-2 block text-sm font-medium text-slate-700">
                {label}
            </label>

            <div className="relative">
                <input
                    type={type === "password" && showPassword ? "text" : type}
                    placeholder={placeholder}
                    name = {name}
                    value = {value}
                    onChange = {onChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 outline-none transition focus:border-[#4776C5] focus:ring-2 focus:ring-blue-100"
                />

                {type === "password" && (
                    <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                )}
                </div>             
        </div>
    )
}

export default InputField