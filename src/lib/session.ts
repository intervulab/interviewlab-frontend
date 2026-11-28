export interface SessionUser {
  id: string;
  name: string;
  email: string;
  targetRole: string;
  isDemo?: boolean;
}

interface StoredSession {
  token: string;
  user: SessionUser;
  createdAt: number;
}

const SESSION_KEY = "interviewlab_session";
const SESSION_COOKIE = "interviewlab_authed";
export const SESSION_UPDATED_EVENT = "interviewlab:session-updated";

function emitSessionUpdated() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SESSION_UPDATED_EVENT));
  }
}

function readStoredSession(): StoredSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredSession;
    if (!parsed?.token || !parsed?.user?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStoredSession(session: StoredSession): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  document.cookie = `${SESSION_COOKIE}=1; path=/; SameSite=Lax`;
  emitSessionUpdated();
}

export function isSessionActive(): boolean {
  return readStoredSession() !== null;
}

export function getSessionUser(): SessionUser | null {
  return readStoredSession()?.user ?? null;
}

export function createUserSession(input: {
  name?: string;
  email: string;
  targetRole?: string;
  isDemo?: boolean;
}): SessionUser {
  const cleanedEmail = input.email.trim().toLowerCase();
  const fallbackName = cleanedEmail.split("@")[0] || "Candidate";
  const user: SessionUser = {
    id:
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `usr_${Date.now()}`,
    name: input.name?.trim() || fallbackName,
    email: cleanedEmail,
    targetRole: input.targetRole?.trim() || "Backend Engineer",
    isDemo: Boolean(input.isDemo),
  };

  writeStoredSession({
    token: `il_tok_${Date.now().toString(36)}`,
    user,
    createdAt: Date.now(),
  });

  return user;
}

export function createDemoSession(): SessionUser {
  return createUserSession({
    name: "Alex Rivera",
    email: "alex.rivera@interviewlab.ai",
    targetRole: "Senior Backend Engineer",
    isDemo: true,
  });
}

export function updateSessionProfile(updates: {
  name?: string;
  targetRole?: string;
}): SessionUser | null {
  const existing = readStoredSession();
  if (!existing) return null;

  const updatedUser: SessionUser = {
    ...existing.user,
    ...(updates.name !== undefined && { name: updates.name.trim() || existing.user.name }),
    ...(updates.targetRole !== undefined && {
      targetRole: updates.targetRole.trim() || existing.user.targetRole,
    }),
  };

  writeStoredSession({
    ...existing,
    user: updatedUser,
  });

  return updatedUser;
}

export function clearUserSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
  document.cookie = `${SESSION_COOKIE}=; path=/; Max-Age=0; SameSite=Lax`;
  emitSessionUpdated();
}

export function getInitialsFromUser(user: SessionUser | null): string {
  if (!user) return "IL";
  const parts = user.name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  if (parts.length === 1 && parts[0].length >= 2) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return user.email.slice(0, 2).toUpperCase() || "IL";
}

export function sanitizeNextPath(nextParam: string | null, fallback: string): string {
  if (!nextParam) return fallback;
  const trimmed = nextParam.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return fallback;
  return trimmed;
}
