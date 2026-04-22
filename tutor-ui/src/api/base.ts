// const BASE_URL = "http://localhost:8080";
const BASE_URL = "/api";

export type ErrorResponse = {
  message: string;
  timestamp: string;
};

export type ApiError = {
  message: string;
  status: number;
  timestamp?: string;
};

export async function apiRequest<T>(url: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(`${BASE_URL}${url}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const errorData: ErrorResponse = await response.json().catch(() => ({
        message: `HTTP Error: ${response.statusText}`,
        timestamp: new Date().toISOString()
      }));

      throw {
        message: errorData.message,
        status: response.status,
        timestamp: errorData.timestamp
      } as ApiError;
    }

    if (response.status === 204) return {} as T;

    return response.json();

  } catch (error) {
    if ((error as ApiError).status) throw error;

    throw {
      message: "Server is unreachable. Please check your connection.",
      status: 503,
      timestamp: new Date().toISOString()
    } as ApiError;
  }
}
