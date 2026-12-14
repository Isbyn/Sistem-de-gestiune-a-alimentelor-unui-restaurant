export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const TOKEN_KEY = "alimente_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

// AuthProvider înregistrează aici o funcție de ieșire din cont, pentru 401
let onUnauthorized = () => {};
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    // Token expirat sau invalid pe o rută protejată: ieșire din cont
    if (res.status === 401 && token && !path.startsWith("/auth/")) {
      onUnauthorized();
    }
    throw new Error(body.error || `Eroare server: ${res.status}`);
  }

  return res.status === 204 ? null : res.json();
}

// Autentificare
export function login(email, parola) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, parola }),
  });
}

export function register(nume, email, parola) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nume, email, parola }),
  });
}

export function fetchMe() {
  return request("/auth/me");
}


export function fetchAlimente() {
  return request("/alimente");
}

export function createAliment(aliment) {
  return request("/alimente", { method: "POST", body: JSON.stringify(aliment) });
}

export function updateAliment(id, changes) {
  return request(`/alimente/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes)
  });
}

export function deleteAliment(id) {
  return request(`/alimente/${id}`, { method: "DELETE" });
}
export function fetchAliment(id) {
  return request(`/alimente/${id}`);
}
export function fetchCategorii() {
  return request("/categorii");
}