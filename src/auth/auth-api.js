async function requestAuth(path, options = {}) {
  let response;
  try {
    response = await fetch(`/api/auth/${path}`, {
      ...options,
      credentials: "include",
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers
      }
    });
  } catch {
    throw new Error("Cannot connect to the account service. Start the app with npm run dev and try again.");
  }

  const data = response.status === 204
    ? null
    : await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.error ?? "The account service is unavailable. Please try again later.");
  }
  return data;
}

export function getSession() {
  return requestAuth("session");
}

export function signUp(credentials) {
  return requestAuth("signup", { method: "POST", body: JSON.stringify(credentials) });
}

export function signIn(credentials) {
  return requestAuth("login", { method: "POST", body: JSON.stringify(credentials) });
}

export function signOut() {
  return requestAuth("logout", { method: "POST" });
}
