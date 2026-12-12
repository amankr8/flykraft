const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(
  /\/$/,
  "",
);

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    credentials: "include",
    ...options,
  });

  const body =
    response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.message || "The request could not be completed.");
  }
  return body;
}

export async function getCsrfToken() {
  const body = await apiRequest("/auth/csrf");
  return body.token;
}
