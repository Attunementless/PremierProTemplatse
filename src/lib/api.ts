/**
 * API client for frontend
 * Calls backend via /api/* routes
 */

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost:4000/api"
    : "/api");

const ABSOLUTE_URL_REGEX = /^https?:\/\//i;

function resolveApiUrl(endpoint: string): string {
  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  if (ABSOLUTE_URL_REGEX.test(API_URL)) {
    return `${API_URL}${normalizedEndpoint}`;
  }

  // Server-side fetch needs absolute URLs.
  if (typeof window === "undefined") {
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
      "http://localhost:3000";

    return `${siteUrl}${API_URL}${normalizedEndpoint}`;
  }

  return `${API_URL}${normalizedEndpoint}`;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

function isNetworkFetchError(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }

  const message = error.message.toLowerCase();
  return (
    message.includes("fetch failed") ||
    message.includes("failed to fetch") ||
    message.includes("econnrefused") ||
    message.includes("enotfound")
  );
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const url = resolveApiUrl(endpoint);

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });

    const contentType = response.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");

    if (!isJson) {
      const raw = await response.text();
      const message = raw.trim().startsWith("<!DOCTYPE")
        ? "API returned HTML instead of JSON. Check API base URL/proxy configuration."
        : "API returned a non-JSON response.";

      throw new ApiError(response.status || 500, message);
    }

    const data = (await response.json()) as ApiResponse<T>;

    if (!response.ok) {
      throw new ApiError(
        response.status,
        data.error || data.message || "API request failed"
      );
    }

    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError(504, `API request timed out: ${url}`);
    }

    if (isNetworkFetchError(error)) {
      throw new ApiError(
        503,
        `Unable to reach API at ${url}. Verify the backend server is running and NEXT_PUBLIC_API_URL is configured correctly.`
      );
    }

    throw new ApiError(
      500,
      error instanceof Error ? error.message : "Unknown error"
    );
  }
}

// Templates API
export const templatesApi = {
  getAll: async () => {
    return apiFetch<any[]>("/templates");
  },

  getById: async (id: string) => {
    return apiFetch<any>(`/templates/${id}`);
  },
};

// Auth API
export const authApi = {
  login: async (email: string, password: string) => {
    return apiFetch<{ user: any; token: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },

  register: async (name: string, email: string, password: string) => {
    return apiFetch<{ user: any; token: string }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
  },
};

// User API
export const userApi = {
  getSaved: async (token: string) => {
    return apiFetch<any[]>("/user/saved", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  save: async (token: string, templateId: string) => {
    return apiFetch<any>("/user/save", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ templateId }),
    });
  },

  unsave: async (token: string, templateId: string) => {
    return apiFetch<any>("/user/unsave", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ templateId }),
    });
  },
};
