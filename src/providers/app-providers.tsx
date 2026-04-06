import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import { useEffect, type PropsWithChildren } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { useAuthStore } from "@/src/features/auth/store/auth.store";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AuthBootstrap() {
  const hydrate = useAuthStore((state) => state.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return null;
}

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <AuthBootstrap />
        <StatusBar style="dark" />
        {children}
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
