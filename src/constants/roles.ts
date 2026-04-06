import type { UserRole } from "@/src/features/auth/types/auth.types";

export const ALL_ROLES: UserRole[] = [
  "OWNER",
  "MANAGER",
  "TENANT",
  "STAFF",
  "SECURITY",
  "ACCOUNTANT",
];

export const roleLabels: Record<UserRole, string> = {
  OWNER: "Owner",
  MANAGER: "Manager",
  TENANT: "Tenant",
  STAFF: "Staff",
  SECURITY: "Security",
  ACCOUNTANT: "Accountant",
};

export interface DashboardModule {
  key: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  allowedRoles: UserRole[];
}

export const dashboardModules: DashboardModule[] = [
  {
    key: "properties",
    title: "Property & Booking",
    description: "Rooms, beds, occupancy and allocation overview.",
    icon: "🏠",
    color: "#2563EB",
    allowedRoles: ["OWNER", "MANAGER", "STAFF"],
  },
  {
    key: "tenants",
    title: "Tenant Management",
    description: "Onboard, view, and move out tenants cleanly.",
    icon: "👤",
    color: "#0F766E",
    allowedRoles: ["OWNER", "MANAGER", "STAFF"],
  },
  {
    key: "payments",
    title: "Payments",
    description: "Invoices, deposits, and payment tracking.",
    icon: "💰",
    color: "#7C3AED",
    allowedRoles: ["OWNER", "MANAGER", "ACCOUNTANT"],
  },
  {
    key: "food",
    title: "Food & Menu",
    description: "Daily menu and tenant opt-in / opt-out.",
    icon: "🍽️",
    color: "#D97706",
    allowedRoles: ["OWNER", "MANAGER", "TENANT"],
  },
  {
    key: "complaints",
    title: "Complaints",
    description: "Raise and track issues with status updates.",
    icon: "🛠️",
    color: "#DC2626",
    allowedRoles: ALL_ROLES,
  },
  {
    key: "visitors",
    title: "Visitors & Admin",
    description: "Visitor logs, staff operations and assets.",
    icon: "👥",
    color: "#0891B2",
    allowedRoles: ["OWNER", "MANAGER", "SECURITY"],
  },
  {
    key: "notifications",
    title: "Notifications",
    description: "In-app updates, reminders and alerts.",
    icon: "🔔",
    color: "#4F46E5",
    allowedRoles: ALL_ROLES,
  },
];

export const canAccessModule = (
  userRoles: UserRole[],
  allowedRoles: UserRole[],
) => allowedRoles.some((role) => userRoles.includes(role));
