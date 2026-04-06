import * as SecureStore from "expo-secure-store";

import type { AuthSession } from "@/src/features/auth/types/auth.types";

const SESSION_KEY = "hivein-auth-session";

export const sessionStorage = {
  async save(session: AuthSession) {
    await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
  },

  async get() {
    const raw = await SecureStore.getItemAsync(SESSION_KEY);

    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as AuthSession;
    } catch {
      await SecureStore.deleteItemAsync(SESSION_KEY);
      return null;
    }
  },

  async clear() {
    await SecureStore.deleteItemAsync(SESSION_KEY);
  },
};
