import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { AppButton } from "@/src/components/ui/app-button";
import { Screen } from "@/src/components/ui/screen";
import { colors, radius, spacing } from "@/src/theme";

export default function ForgotPasswordScreen() {
  return (
    <Screen contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Forgot password (OTP)</Text>
        <Text style={styles.description}>
          The API client is ready for the OTP flow. The next screen can collect
          email, verify OTP, and post the new password.
        </Text>

        <Link href="/(auth)/login" asChild>
          <AppButton title="Back to login" variant="ghost" />
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.lg,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "800",
  },
  description: {
    color: colors.mutedText,
    fontSize: 15,
    lineHeight: 22,
  },
});
