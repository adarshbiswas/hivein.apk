export type UserRole =
  | "OWNER"
  | "MANAGER"
  | "TENANT"
  | "STAFF"
  | "SECURITY"
  | "ACCOUNTANT";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  roles: UserRole[];
}

export interface AuthSession {
  accessToken: string;
  refreshToken?: string;
  user: AuthUser;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthApiResponse {
  accessToken?: string;
  refreshToken?: string;
  token?: string;
  jwt?: string;
  roles?: string[];
  authorities?: string[];
  user?: Partial<AuthUser> & {
    roles?: string[];
    authorities?: string[];
  };
  userId?: string | number;
  name?: string;
  email?: string;
}
