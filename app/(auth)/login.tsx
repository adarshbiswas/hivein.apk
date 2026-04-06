import { zodResolver } from "@hookform/resolvers/zod";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, Text, View } from "react-native";

import { AppButton } from "@/src/components/ui/app-button";
import { AppInput } from "@/src/components/ui/app-input";
import { Screen } from "@/src/components/ui/screen";
import { authService } from "@/src/features/auth/api/auth.service";
import {
    loginSchema,
    type LoginFormValues,
} from "@/src/features/auth/schemas/login.schema";
import { useAuthStore } from "@/src/features/auth/store/auth.store";
import { getApiErrorMessage } from "@/src/lib/api/client";
import { colors, radius, spacing } from "@/src/theme";

export default function LoginScreen() {
  const signIn = useAuthStore((state) => state.signIn);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);

    try {
      const session = await authService.login(values);
      await signIn(session);
      router.replace("/(app)/home");
    } catch (error) {
      setServerError(getApiErrorMessage(error));
    }
  });

  return (
    <Screen scroll contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>PG / Hostel Management</Text>
        <Text style={styles.title}>Welcome to HiveIn PG</Text>
        <Text style={styles.subtitle}>
          Sign in to manage properties, tenants, complaints, food, and payments
          from one app.
        </Text>
      </View>

      <View style={styles.card}>
        {serverError ? (
          <Text style={styles.serverError}>{serverError}</Text>
        ) : null}

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              autoComplete="email"
              keyboardType="email-address"
              label="Email"
              onBlur={onBlur}
              onChangeText={onChange}
              placeholder="owner@hivein.com"
              value={value}
              error={errors.email?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              autoComplete="password"
              label="Password"
              onBlur={onBlur}
              onChangeText={onChange}
              placeholder="••••••••"
              secureTextEntry
              value={value}
              error={errors.password?.message}
            />
          )}
        />

        <AppButton
          title="Sign in"
          loading={isSubmitting}
          onPress={() => void onSubmit()}
        />

        <View style={styles.linksRow}>
          <Link href="/(auth)/forgot-password" style={styles.link}>
            Forgot password?
          </Link>
          <Link href="/(auth)/register" style={styles.link}>
            Create account
          </Link>
        </View>
      </View>

      <View style={styles.noteBox}>
        <Text style={styles.noteTitle}>Expo note</Text>
        <Text style={styles.noteText}>
          Set `EXPO_PUBLIC_API_URL` before testing. On a real device, use your
          machine&apos;s LAN IP instead of `localhost`.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.lg,
    justifyContent: "center",
  },
  hero: {
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "800",
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.lg,
  },
  serverError: {
    backgroundColor: "#FEF2F2",
    borderRadius: radius.md,
    color: colors.danger,
    padding: spacing.sm,
  },
  linksRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  link: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },
  noteBox: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    gap: 4,
    padding: spacing.md,
  },
  noteTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "700",
  },
  noteText: {
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 20,
  },
});
