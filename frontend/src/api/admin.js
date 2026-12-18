const API_BASE_URL = "http://localhost:8000"
 
export const getAdminDashboard = async() => {
    const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
        method: "GET",
        credentials: "include",
    })

    const data = await response.json()

    if(!response.ok) {
        throw new Error(data.details || "Unable to reach dashboard")
    }

    return data 
}