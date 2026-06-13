const AUTH_KEY = 'hotline_auth';

export function getStoredAuth() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null');
  } catch {
    return null;
  }
}

export function saveAuth(payload) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(payload));
  window.dispatchEvent(new CustomEvent('auth-updated'));
}

export function clearAuth() {
  localStorage.removeItem(AUTH_KEY);
  window.dispatchEvent(new CustomEvent('auth-updated'));
}

export function getDisplayName(user) {
  if (!user) return '';
  if (user.name) return user.name;
  return user.email?.split('@')[0] || 'клиент';
}
