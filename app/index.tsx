import { Redirect } from "expo-router";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import { useAuthStore } from "@/src/features/auth/store/auth.store";
import { colors } from "@/src/theme";

export default function Index() {
  const status = useAuthStore((state) => state.status);

  if (status === "hydrating") {
    return (
      <View style={styles.loader}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <Redirect
      href={status === "authenticated" ? "/(app)/home" : "/(auth)/login"}
    />
  );
}

const styles = StyleSheet.create({
  loader: {
    alignItems: "center",
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: "center",
  },
});
