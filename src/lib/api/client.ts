import axios, {
    AxiosError,
    isAxiosError,
    type InternalAxiosRequestConfig,
} from "axios";

import { env } from "@/src/config/env";
import { useAuthStore } from "@/src/features/auth/store/auth.store";
import { sessionStorage } from "@/src/lib/storage/token-storage";

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

export const apiClient = axios.create({
  baseURL: env.apiUrl,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

const refreshClient = axios.create({
  baseURL: env.apiUrl,
  timeout: 15000,
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().session?.accessToken;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    const currentSession = useAuthStore.getState().session;

    if (!currentSession?.refreshToken) {
      await useAuthStore.getState().signOut();
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const { data } = await refreshClient.post<{
        accessToken?: string;
        token?: string;
        refreshToken?: string;
      }>("/auth/refresh", {
        refreshToken: currentSession.refreshToken,
      });

      const nextAccessToken = data.accessToken ?? data.token;

      if (!nextAccessToken) {
        throw new Error("Refresh endpoint did not return a new access token.");
      }

      const nextSession = {
        ...currentSession,
        accessToken: nextAccessToken,
        refreshToken: data.refreshToken ?? currentSession.refreshToken,
      };

      await sessionStorage.save(nextSession);
      useAuthStore.setState({
        session: nextSession,
        status: "authenticated",
      });

      originalRequest.headers.Authorization = `Bearer ${nextSession.accessToken}`;
      return apiClient(originalRequest);
    } catch (refreshError) {
      await useAuthStore.getState().signOut();
      return Promise.reject(refreshError);
    }
  },
);

export const getApiErrorMessage = (error: unknown) => {
  if (isAxiosError(error)) {
    const payload = error.response?.data as
      | { message?: string; error?: string }
      | undefined;

    return payload?.message ?? payload?.error ?? error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
};
