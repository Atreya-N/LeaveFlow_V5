const API_BASE_URL = "http://localhost:8000"

export const loginUser = async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials), 
    })

    const data = await response.json()
    
    if (!response.ok) {
        throw new Error(data.detail || "Login failed")
    }

    return data
}

export const getCurrentUser = async () => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: "GET",
        credentials: "include",
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.detail || "Unable to restore session")
    }

    return data
}

export const getAdminDashboard = async (token) => {
    const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
        },
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.detail || "Unable to access dashboard")
    }

    return data
}

export const logoutUser = async () => {
    const response = await fetch(`${API_BASE_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
    })

    if (!response.ok) {
        throw new Error("Logout failed")
    }

    return response.json()
}