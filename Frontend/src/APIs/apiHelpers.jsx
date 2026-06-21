// src/api/apiHelper.js
import API_BASE_URL from "../APIs/apiInstants";

export const apiRequest = async (
  endpoint,
  method = "GET",
  body = null,
  useAuth = true,
) => {
  const headers = { "Content-Type": "application/json" };
  if (useAuth) {
    const token = localStorage.getItem("access_token");
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  // Check if response has content
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = {};
  }

  if (!res.ok) throw new Error(data.detail || "API Error");
  return data;
};

//  Fetch all users (GET)
export const getUsers = () => {
  return apiRequest("/admin/users", "GET", null, true);
};

//  Deactivate a user (PUT)
export const inactiveUser = (userId) => {
  return apiRequest(`/admin/users/${userId}/deactivate`, "PUT", null, true);
};

//  Activate a user (PUT)
export const activateUser = (userId) => {
  return apiRequest(`/admin/users/${userId}/activate`, "PUT", null, true);
};