import { ALL_ROLES } from "@/src/constants/roles";
import { apiClient } from "@/src/lib/api/client";

import type {
    AuthApiResponse,
    AuthSession,
    LoginPayload,
    UserRole,
} from "../types/auth.types";

const normalizeRoles = (roles: unknown): UserRole[] => {
  if (!Array.isArray(roles)) {
    return ["TENANT"];
  }

  return roles
    .map((role) => String(role).toUpperCase())
    .filter((role): role is UserRole => ALL_ROLES.includes(role as UserRole));
};

const normalizeSession = (
  payload: AuthApiResponse,
  fallbackEmail: string,
): AuthSession => {
  const accessToken = payload.accessToken ?? payload.token ?? payload.jwt;

  if (!accessToken) {
    throw new Error("Login response did not include an access token.");
  }

  const roles = normalizeRoles(
    payload.user?.roles ??
      payload.roles ??
      payload.user?.authorities ??
      payload.authorities,
  );

  return {
    accessToken,
    refreshToken: payload.refreshToken,
    user: {
      id: String(payload.user?.id ?? payload.userId ?? ""),
      name: payload.user?.name ?? payload.name ?? fallbackEmail,
      email: payload.user?.email ?? payload.email ?? fallbackEmail,
      roles: roles.length ? roles : ["TENANT"],
    },
  };
};

export const authService = {
  async login(credentials: LoginPayload) {
    const { data } = await apiClient.post<AuthApiResponse>(
      "/auth/login",
      credentials,
    );

    return normalizeSession(data, credentials.email);
  },

  async register(payload: Record<string, unknown>) {
    const { data } = await apiClient.post("/auth/register", payload);
    return data;
  },

  async requestForgotPasswordOtp(email: string) {
    const { data } = await apiClient.post("/auth/forgot-password", { email });
    return data;
  },
};
