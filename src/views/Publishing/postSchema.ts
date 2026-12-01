import { z } from "zod";
import { PLATFORM_BY_ID, PLATFORM_IDS } from "@/constants/platforms";
import type { IPlatform } from "@/typings/social";

/** A file picked in the composer. `url` is a local blob: URL for the preview (revoked when removed or closed). */
const mediaItem = z.object({
  id: z.string(),
  name: z.string(),
  kind: z.enum(["image", "video"]),
  url: z.string(),
  file: z.custom<File>((v) => typeof File !== "undefined" && v instanceof File),
});

export type TMediaItem = z.infer<typeof mediaItem>;

export const MAX_MEDIA = 10;

/** Characters as people count them (emoji = 1), close to how the platforms count. */
export const captionLength = (caption: string) => [...caption].length;

const list = (items: string[]) => new Intl.ListFormat("en", { type: "conjunction" }).format(items);
const names = (platforms: IPlatform[]) => list(platforms.map((p) => p.name));

/**
 * Composer validation, including each selected platform's own rules (caption length, required media).
 * The backend checks everything again before anything is published.
 */
export const postSchema = z
  .object({
    platforms: z.array(z.enum(PLATFORM_IDS)).min(1, "Choose at least one platform."),
    caption: z.string(),
    media: z.array(mediaItem).max(MAX_MEDIA, `Add up to ${MAX_MEDIA} files.`),
    timing: z.enum(["now", "schedule"]),
    /** Local date and time, "YYYY-MM-DDTHH:mm" (a datetime-local input's value). */
    scheduledAt: z.string(),
  })
  .superRefine((v, ctx) => {
    const selected = v.platforms.map((id) => PLATFORM_BY_ID[id]);
    const length = captionLength(v.caption);

    if (!v.caption.trim() && v.media.length === 0)
      ctx.addIssue({ code: "custom", path: ["caption"], message: "Write a caption or add a photo or video." });

    const tooLong = selected.filter((p) => length > p.captionLimit);
    if (tooLong.length)
      ctx.addIssue({
        code: "custom",
        path: ["caption"],
        message: `Too long for ${list(tooLong.map((p) => `${p.name} (max ${p.captionLimit.toLocaleString("en-US")})`))}.`,
      });

    // One message per field (the form shows a single error per field), so media rules are combined.
    const mediaProblems: string[] = [];
    const needVideo = selected.filter((p) => p.mediaRequired === "video");
    if (needVideo.length && !v.media.some((m) => m.kind === "video"))
      mediaProblems.push(`${names(needVideo)} ${needVideo.length > 1 ? "need" : "needs"} a video.`);
    const needMedia = selected.filter((p) => p.mediaRequired === "any");
    if (needMedia.length && v.media.length === 0)
      mediaProblems.push(`${names(needMedia)} ${needMedia.length > 1 ? "need" : "needs"} a photo or video.`);
    if (mediaProblems.length) ctx.addIssue({ code: "custom", path: ["media"], message: mediaProblems.join(" ") });

    if (v.timing === "schedule") {
      if (!v.scheduledAt) ctx.addIssue({ code: "custom", path: ["scheduledAt"], message: "Choose a date and time." });
      else if (new Date(v.scheduledAt) <= new Date())
        ctx.addIssue({ code: "custom", path: ["scheduledAt"], message: "Choose a date and time in the future." });
    }
  });

export type PostValues = z.infer<typeof postSchema>;
