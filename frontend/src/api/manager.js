const API_BASE_URL = "http://localhost:8000"


export const getManagerTeam = async () => {
  const response = await fetch(`${API_BASE_URL}/users/team/`, {
    method: "GET",
    credentials: "include",
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || "Unable to fetch team members")
  }

  return data
}


export const getTeamLeaveRequests = async () => {
  const response = await fetch(`${API_BASE_URL}/leave/manager/requests/`, {
    method: "GET",
    credentials: "include",
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || "Unable to fetch team leave requests")
  }

  return data
}


export const getMyLeaveRequests = async () => {
  const response = await fetch(`${API_BASE_URL}/leave/my-requests/`, {
    method: "GET",
    credentials: "include",
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || "Unable to fetch your leave history")
  }

  return data
}


export const getManagerStats = async () => {
  const response = await fetch(`${API_BASE_URL}/leave/manager/stats/`, {
    method: "GET",
    credentials: "include",
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || "Unable to fetch manager statistics")
  }

  return data
}


export const updateLeaveDecision = async (leaveId, status) => {
  const response = await fetch(
    `${API_BASE_URL}/leave/manager/requests/${leaveId}/decision/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ status }),
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || "Unable to update leave decision")
  }

  return data
}

export const applyForLeave = async (leaveData) => {
  const response = await fetch(`${API_BASE_URL}/leave/apply/`, {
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

export const getMyPaidLeaveBalance = async () => {
  const response = await fetch(`${API_BASE_URL}/leave/my-balance/`, {
    method: "GET",
    credentials: "include",
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || "Failed to load paid leave balance")
  }

  return data
}