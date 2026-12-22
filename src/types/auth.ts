export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role?: {
    id: number;
    name: string;
  };
  profile?: {
    phone?: string | null;
    address?: string | null;
    gender?: string | null;
    birthdate?: string | null;
  } | null;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: AuthUser;
}

export interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
}
