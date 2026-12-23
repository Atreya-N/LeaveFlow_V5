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

export const createUser = async (userData) => {
    const response = await fetch(`${API_BASE_URL}/users/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(userData),
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.detail || "Unable to create user")
    }

    return data
}

export const getUsers = async () => {
    const response = await fetch(`${API_BASE_URL}/users/`, {
        method: "GET",
        credentials: "include",
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.detail || "Unable to fetch users")
    }

    return data
}

export const getManagers = async () => {
    const response = await fetch(`${API_BASE_URL}/users/managers/`, {
        method: "GET",
        credentials: "include",
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.detail || "Unable to fetch managers")
    }

    return data
}

export const getManagerAssignments = async () => {
    const response = await fetch(`${API_BASE_URL}/users/assignments/`, {
        method: "GET",
        credentials: "include",
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.detail || "Unable to fetch manager assignments")
    }

    return data
}

export const getAllLeaveRequests = async () => {
    const response = await fetch(`${API_BASE_URL}/leave/admin/requests/`, {
        method: "GET",
        credentials: "include",
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.detail || "Unable to fetch leave requests")
    }

    return data
}

export const allocatePaidLeave = async (userId, days) => {
    const response = await fetch(
        `${API_BASE_URL}/users/${userId}/paid-leave/`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ days: Number(days) }),
        }
    )

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.detail || "Unable to allocate paid leave")
    }

    return data
}

export const updateManagerAssignment = async (userId, managerId) => {
    const response = await fetch(
        `${API_BASE_URL}/users/${userId}/manager/`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ manager_id: managerId }),
        }
    )

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.detail || "Unable to update manager assignment")
    }

    return data
}