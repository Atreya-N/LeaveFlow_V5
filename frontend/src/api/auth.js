const API_BASE_URL = "http://127.0.0.1:8000"

export const loginUser = async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials), 
    })

    const data = await response.json()
    return data
}