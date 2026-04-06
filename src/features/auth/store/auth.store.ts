import { create } from "zustand";

import { sessionStorage } from "@/src/lib/storage/token-storage";

import type { AuthSession } from "../types/auth.types";

type AuthStatus = "hydrating" | "authenticated" | "guest";

interface AuthState {
  session: AuthSession | null;
  status: AuthStatus;
  hydrate: () => Promise<void>;
  signIn: (session: AuthSession) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  status: "hydrating",

  hydrate: async () => {
    try {
      const session = await sessionStorage.get();

      set({
        session,
        status: session ? "authenticated" : "guest",
      });
    } catch {
      set({ session: null, status: "guest" });
    }
  },

  signIn: async (session) => {
    await sessionStorage.save(session);
    set({ session, status: "authenticated" });
  },

  signOut: async () => {
    await sessionStorage.clear();
    set({ session: null, status: "guest" });
  },
}));
