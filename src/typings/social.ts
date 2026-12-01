/** Social platforms and connected-account shapes, shared by the landing page and the app. */

export type TPlatform = "facebook" | "instagram" | "linkedin" | "tiktok" | "x" | "threads";

/** What Socia can do with an account. Only enabled when the platform's official API (and approved permissions) allow it. */
export type TCapability = "publish" | "inbox" | "comments" | "analytics";

export interface IPlatform {
  id: TPlatform;
  name: string;
  /** Two-letter code shown in mono badges (FB, IG, …). */
  code: string;
  /** Account types that can be connected, as the platform names them. */
  accountTypes: string[];
  /** Max caption length the platform accepts for a post (checked again by the backend before publishing). */
  captionLimit: number;
  /** Media the platform needs on every post: "any" = image or video, "video" = video only. */
  mediaRequired?: "any" | "video";
}

/**
 * Connection state of an account, as reported by the backend after OAuth.
 * The frontend never holds platform access tokens; these come from the API only.
 */
export type TConnectionStatus = "connected" | "expired" | "pending" | "disconnected";

export interface ISocialAccount {
  id: string;
  platform: TPlatform;
  name: string;
  /** e.g. "Facebook Page", "Instagram Business". */
  accountType: string;
  status: TConnectionStatus;
  capabilities: TCapability[];
}

export type TPostStatus = "draft" | "review" | "scheduled" | "publishing" | "published" | "failed";
