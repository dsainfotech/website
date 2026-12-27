const TOKEN_STORAGE_KEY = "dsa_infotech_auth_token";

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8787"
).replace(/\/+$/, "");

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(
    statusCode: number,
    code: string,
    message: string,
    details?: unknown,
  ) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

export function getAuthToken(): string | null {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setAuthToken(token: string | null): void {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // ignore storage restrictions
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }
  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  const token = getAuthToken();
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: "include",
  });

  const text = await response.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const errObj = (data ?? {}) as {
      code?: string;
      message?: string;
      details?: unknown;
    };
    throw new ApiError(
      response.status,
      errObj.code || "API_ERROR",
      errObj.message || `Request failed with status ${response.status}.`,
      errObj.details,
    );
  }

  return data as T;
}

export function getFriendlyApiErrorMessage(
  error: unknown,
  context: "public" | "admin" = "admin",
): string {
  if (error instanceof ApiError) {
    if (error.statusCode === 401 || error.statusCode === 403) {
      return context === "public"
        ? "We could not submit your request right now. Please try again in a moment."
        : "Your admin session has expired or is not authorized. Please sign in again.";
    }
    if (error.statusCode === 429) {
      return "Too many requests. Please wait a few minutes and try again.";
    }
    return error.message;
  }

  // RTK Query FetchBaseQueryError: { status, data } or { status: 'FETCH_ERROR', error }
  if (typeof error === "object" && error !== null && "status" in error) {
    const rtkErr = error as {
      status: number | string;
      data?: { message?: string };
      error?: string;
    };
    if (typeof rtkErr.status === "number") {
      if (rtkErr.status === 401 || rtkErr.status === 403) {
        return context === "public"
          ? "We could not submit your request right now. Please try again in a moment."
          : "Your admin session has expired or is not authorized. Please sign in again.";
      }
      if (rtkErr.status === 429) {
        return "Too many requests. Please wait a few minutes and try again.";
      }
      if (rtkErr.data?.message) {
        return rtkErr.data.message;
      }
      return `Request failed with status ${rtkErr.status}.`;
    }
    if (rtkErr.status === "FETCH_ERROR" || rtkErr.status === "TIMEOUT_ERROR") {
      return "Unable to reach the backend server. Please verify the API connection and try again.";
    }
    if (typeof rtkErr.error === "string" && rtkErr.error) {
      return rtkErr.error;
    }
  }

  if (error instanceof TypeError) {
    return "Unable to reach the backend server. Please verify the API connection and try again.";
  }
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof (error as { message?: unknown }).message === "string" &&
    (error as { message: string }).message
  ) {
    return (error as { message: string }).message;
  }
  return "An unexpected error occurred. Please try again.";
}
