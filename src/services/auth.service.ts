import { API_URL } from "@/lib/api";
import type {
  LoginPayload,
  RegisterPayload,
  AuthResponse,
  AuthUser,
  ApiErrorResponse,
} from "@/types/auth";

async function handleAuthResponse<T>(response: Response): Promise<T> {
  const result = await response.json();

  if (!response.ok) {
    const error = result as ApiErrorResponse;

    const validationMessages = error.errors
      ? Object.values(error.errors).flat().join(" ")
      : "";

    throw new Error(
      validationMessages || error.message || "Something went wrong.",
    );
  }

  return result as T;
}

// Login
export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  return handleAuthResponse<AuthResponse>(response);
}

// Register
export async function register(
  payload: RegisterPayload,
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  return handleAuthResponse<AuthResponse>(response);
}

// Get logged-in customer
export async function getCurrentUser(token: string): Promise<AuthUser> {
  const response = await fetch(`${API_URL}/user`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const result = await handleAuthResponse<{
    success: boolean;
    user: AuthUser;
  }>(response);

  return result.user;
}

// Logout
export async function logout(token: string): Promise<void> {
  const response = await fetch(`${API_URL}/logout`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  await handleAuthResponse<{ success: boolean; message: string }>(response);
}
