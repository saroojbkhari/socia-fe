/** Request/response shapes of the backend's /auth endpoints (see the backend repo: src/modules/auth/auth.schemas.ts). */

export interface IMessageResponse {
  message: string;
}

/** Sign-up: email, password and company. The person's name is asked for later. */
export interface IRegisterPayload {
  email: string;
  password: string;
  /** Shown as "Company" on the form; becomes the workspace's name. */
  workspaceName: string;
}

export interface ILoginPayload {
  email: string;
  password: string;
}

export interface IResetPasswordPayload {
  token: string;
  password: string;
}

/** A user's role in their workspace. UI labels live in components/AccountMenu. */
export type TRole = "owner" | "admin" | "manager" | "editor" | "support_agent";

export interface IAuthUser {
  id: string;
  workspaceId: string;
  /** null until the user gives their name (sign-up doesn't ask for it). */
  name: string | null;
  email: string;
  phone: string | null;
  role: TRole;
}

export interface IAuthTokens {
  /** JWT, sent as `Authorization: Bearer <token>`. Valid 15 minutes. Kept in memory only. */
  accessToken: string;
  /** Seconds until the access token expires (900). */
  accessTokenExpiresIn: number;
  /** Opaque, single use: /auth/refresh returns a NEW one each time. Valid 30 days. Kept in localStorage. */
  refreshToken: string;
}

/** Returned by /auth/login and /auth/refresh. `user` is always the current user (the role may have changed). */
export interface IAuthTokensResponse extends IAuthTokens {
  user: IAuthUser;
}

export enum ESessionStatus {
  /** The startup refresh hasn't finished yet. */
  Unknown = "unknown",
  Authenticated = "authenticated",
  Anonymous = "anonymous",
}
