"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { AuthUser, LoginPayload, RegisterPayload } from "@/types/auth";

import {
  login as loginApi,
  register as registerApi,
  getCurrentUser,
  logout as logoutApi,
} from "@/services/auth.service";

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  authLoading: boolean;
  loginModalOpen: boolean;

  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;

  openLoginModal: () => void;
  closeLoginModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = "sstore-auth-token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  // Restore customer session when the website loads.
  useEffect(() => {
    let isActive = true;

    const restoreSession = async () => {
      try {
        const savedToken = localStorage.getItem(TOKEN_KEY);

        if (!savedToken) {
          return;
        }

        const currentUser = await getCurrentUser(savedToken);

        if (!isActive) return;

        setToken(savedToken);
        setUser(currentUser);
      } catch (error) {
        console.error("Could not restore authentication:", error);

        localStorage.removeItem(TOKEN_KEY);

        if (!isActive) return;

        setToken(null);
        setUser(null);
      } finally {
        if (isActive) {
          setAuthLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      isActive = false;
    };
  }, []);

  // Save the authenticated customer.
  const saveSession = useCallback((newToken: string, newUser: AuthUser) => {
    localStorage.setItem(TOKEN_KEY, newToken);

    setToken(newToken);
    setUser(newUser);
    setLoginModalOpen(false);
  }, []);

  // Login
  const login = useCallback(
    async (payload: LoginPayload) => {
      const result = await loginApi(payload);
      saveSession(result.token, result.user);
    },
    [saveSession],
  );

  // Register and automatically sign in.
  const register = useCallback(
    async (payload: RegisterPayload) => {
      const result = await registerApi(payload);
      saveSession(result.token, result.user);
    },
    [saveSession],
  );

  // Logout
  const logout = useCallback(async () => {
    const currentToken = token;

    try {
      if (currentToken) {
        await logoutApi(currentToken);
      }
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      setToken(null);
      setUser(null);
      setLoginModalOpen(false);
    }
  }, [token]);

  const openLoginModal = useCallback(() => {
    setLoginModalOpen(true);
  }, []);

  const closeLoginModal = useCallback(() => {
    setLoginModalOpen(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        authLoading,
        loginModalOpen,
        login,
        register,
        logout,
        openLoginModal,
        closeLoginModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
