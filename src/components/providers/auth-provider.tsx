"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import {
  rentsafeApi,
  type ApiAuthResponse,
  type ApiUser,
} from "@/lib/api/rentsafe-api";

const TOKEN_KEY = "rentsafe.access_token";

interface AuthContextValue {
  user: ApiUser | null;
  token: string | null;
  login: (email: string, password: string) => Promise<ApiAuthResponse>;
  register: (payload: {
    fullName: string;
    email: string;
    phone?: string;
    password: string;
    role: "TENANT" | "LANDLORD";
  }) => Promise<ApiAuthResponse>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<ApiUser | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const persistSession = useCallback((res: ApiAuthResponse) => {
    setUser(res.user);
    setToken(res.accessToken);
    try {
      window.sessionStorage.setItem(TOKEN_KEY, res.accessToken);
    } catch {
      // Ignore storage errors gracefully.
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const res = await rentsafeApi.login({ email, password });
      persistSession(res);
      return res;
    },
    [persistSession],
  );

  const register = useCallback(
    async (payload: {
      fullName: string;
      email: string;
      phone?: string;
      password: string;
      role: "TENANT" | "LANDLORD";
    }) => {
      const res = await rentsafeApi.register(payload);
      persistSession(res);
      return res;
    },
    [persistSession],
  );

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    try {
      window.sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      // Ignore storage errors gracefully.
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}

export function dashboardPathForRole(role: ApiUser["role"]): string {
  switch (role) {
    case "LANDLORD":
      return "/landlord/dashboard";
    case "ADMIN":
      return "/admin/dashboard";
    default:
      return "/tenant/dashboard";
  }
}
