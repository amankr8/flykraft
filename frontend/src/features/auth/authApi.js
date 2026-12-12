import { apiRequest, getCsrfToken } from "../../lib/apiClient.js";

async function postCredentials(path, credentials) {
  const token = await getCsrfToken();
  return apiRequest(path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-XSRF-TOKEN": token,
    },
    body: JSON.stringify(credentials),
  });
}

export function signup(credentials) {
  return postCredentials("/auth/signup", credentials);
}

export function login(credentials) {
  return postCredentials("/auth/login", credentials);
}
