const TOKEN_KEY = "token";

/**
 * Returns the current auth token, checking localStorage first
 * (used when "Remember Me" was checked at login) and falling back
 * to sessionStorage (used for session-only logins).
 *
 * This is the single source of truth for reading the token —
 * every component should use this instead of calling
 * localStorage/sessionStorage directly, so "Remember Me" actually
 * works consistently across the app.
 */
export function getToken() {
  return (
    localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY)
  );
}

/**
 * Stores the token in localStorage (persists across browser sessions)
 * or sessionStorage (cleared when the tab/browser closes), based on
 * the "Remember Me" choice at login.
 */
export function setToken(token, remember) {
  if (remember) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    sessionStorage.setItem(TOKEN_KEY, token);
  }
}

/**
 * Clears the token from both storages, regardless of which one
 * it was saved to — so logout always works.
 */
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
}

export function isLoggedIn() {
  return Boolean(getToken());
}