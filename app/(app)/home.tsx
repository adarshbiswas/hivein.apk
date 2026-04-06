import { StyleSheet, Text, View } from "react-native";

import { AppButton } from "@/src/components/ui/app-button";
import { Screen } from "@/src/components/ui/screen";
import {
    canAccessModule,
    dashboardModules,
    roleLabels,
} from "@/src/constants/roles";
import { useAuthStore } from "@/src/features/auth/store/auth.store";
import { colors, radius, spacing } from "@/src/theme";

const quickStats = [
  { label: "Occupancy", value: "84%" },
  { label: "Open complaints", value: "12" },
  { label: "Due invoices", value: "08" },
];

export default function HomeScreen() {
  const session = useAuthStore((state) => state.session);
  const signOut = useAuthStore((state) => state.signOut);

  if (!session) {
    return null;
  }

  const { user } = session;
  const visibleModules = dashboardModules.filter((module) =>
    canAccessModule(user.roles, module.allowedRoles),
  );

  return (
    <Screen scroll contentContainerStyle={styles.container}>
      <View style={styles.heroCard}>
        <Text style={styles.greeting}>Hello, {user.name.split(" ")[0]}</Text>
        <Text style={styles.heroTitle}>Operations dashboard</Text>
        <Text style={styles.heroSubtitle}>
          Start with auth, then expand each module into properties, tenants,
          payments, food, complaints, and notifications.
        </Text>

        <View style={styles.rolesRow}>
          {user.roles.map((role) => (
            <View key={role} style={styles.roleChip}>
              <Text style={styles.roleChipText}>{roleLabels[role]}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick overview</Text>
        <Text style={styles.sectionCaption}>
          Replace these with live queries next.
        </Text>
      </View>

      <View style={styles.statsRow}>
        {quickStats.map((item) => (
          <View key={item.label} style={styles.statCard}>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Modules for your role</Text>
        <Text style={styles.sectionCaption}>
          This is the role-based UI pattern for OWNER, MANAGER, TENANT, STAFF,
          SECURITY, and ACCOUNTANT.
        </Text>
      </View>

      <View style={styles.modulesList}>
        {visibleModules.map((module) => (
          <View
            key={module.key}
            style={[styles.moduleCard, { borderLeftColor: module.color }]}
          >
            <Text style={styles.moduleIcon}>{module.icon}</Text>
            <View style={styles.moduleCopy}>
              <Text style={styles.moduleTitle}>{module.title}</Text>
              <Text style={styles.moduleDescription}>{module.description}</Text>
            </View>
          </View>
        ))}
      </View>

      <AppButton
        title="Sign out"
        variant="ghost"
        onPress={() => void signOut()}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.lg,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.lg,
  },
  greeting: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "700",
  },
  heroTitle: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "800",
  },
  heroSubtitle: {
    color: colors.mutedText,
    fontSize: 15,
    lineHeight: 22,
  },
  rolesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: spacing.xs,
  },
  roleChip: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  roleChipText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "700",
  },
  sectionHeader: {
    gap: 4,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800",
  },
  sectionCaption: {
    color: colors.mutedText,
    fontSize: 13,
  },
  statsRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  statCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flex: 1,
    gap: 4,
    padding: spacing.md,
  },
  statValue: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "800",
  },
  statLabel: {
    color: colors.mutedText,
    fontSize: 12,
  },
  modulesList: {
    gap: spacing.sm,
  },
  moduleCard: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderLeftWidth: 4,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.md,
    padding: spacing.md,
  },
  moduleIcon: {
    fontSize: 24,
  },
  moduleCopy: {
    flex: 1,
    gap: 4,
  },
  moduleTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700",
  },
  moduleDescription: {
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 19,
  },
});
