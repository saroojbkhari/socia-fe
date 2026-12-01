import type { IPlatform, TPlatform } from "@/typings/social";

/**
 * Networks Socia integrates with (official APIs and OAuth only), in display order.
 * `captionLimit` / `mediaRequired` are the platforms' posting rules, used for instant feedback in the composer.
 */
export const PLATFORMS: IPlatform[] = [
  { id: "facebook", name: "Facebook", code: "FB", accountTypes: ["Facebook Page"], captionLimit: 63206 },
  {
    id: "instagram",
    name: "Instagram",
    code: "IG",
    accountTypes: ["Instagram Business", "Instagram Creator"],
    captionLimit: 2200,
    mediaRequired: "any",
  },
  { id: "linkedin", name: "LinkedIn", code: "LI", accountTypes: ["LinkedIn profile", "LinkedIn organization"], captionLimit: 3000 },
  { id: "tiktok", name: "TikTok", code: "TT", accountTypes: ["TikTok account"], captionLimit: 2200, mediaRequired: "video" },
  { id: "x", name: "X", code: "X", accountTypes: ["X account"], captionLimit: 280 },
  { id: "threads", name: "Threads", code: "TH", accountTypes: ["Threads profile"], captionLimit: 500 },
];

export const PLATFORM_BY_ID = Object.fromEntries(PLATFORMS.map((p) => [p.id, p])) as Record<TPlatform, IPlatform>;

export const PLATFORM_IDS = PLATFORMS.map((p) => p.id) as [TPlatform, ...TPlatform[]];
