const TOKEN_KEY = "interviewlab_token";
const USER_KEY = "interviewlab_user";

export interface StoredUser {
  id: string;
  email: string;
  role: string;
  profile?: {
    firstName?: string;
    lastName?: string;
    targetRole?: string | null;
  };
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export const USER_UPDATED_EVENT = "interviewlab:user-updated";

export function setAuthSession(token: string, user: StoredUser): void {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event(USER_UPDATED_EVENT));
}

export function updateStoredUserProfile(updates: {
  firstName?: string;
  lastName?: string;
  targetRole?: string | null;
}): StoredUser | null {
  const existing = getStoredUser();
  if (!existing) return null;
  const next: StoredUser = {
    ...existing,
    profile: {
      ...existing.profile,
      ...updates,
    },
  };
  localStorage.setItem(USER_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(USER_UPDATED_EVENT));
  return next;
}

export function getStoredUser(): StoredUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredUser;
  } catch {
    return null;
  }
}

export function clearAuthSession(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function isAuthenticated(): boolean {
  return Boolean(getAuthToken());
}
