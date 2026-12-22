
const API_URL = "http://localhost:8000"

export const applyForLeave = async (leaveData) => {
  const response = await fetch(`${API_URL}/leave/apply/`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(leaveData),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || "Failed to submit leave application")
  }

  return data
}

export const getMyLeaveRequests = async () => {
  const response = await fetch(`${API_URL}/leave/my-requests/`, {
    method: "GET",
    credentials: "include",
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || "Failed to load leave history")
  }

  return data
}

export const getMyPaidLeaveBalance = async () => {
  const response = await fetch(`${API_URL}/leave/my-balance/`, {
    method: "GET",
    credentials: "include",
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || "Failed to load paid leave balance")
  }

  return data
}