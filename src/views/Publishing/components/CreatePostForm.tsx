"use client";

import { useEffect, useRef, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Icon from "@/components/Icon";
import PlatformIcon from "@/components/PlatformIcon";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { DropdownMenu } from "radix-ui";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { PLATFORMS, PLATFORM_BY_ID } from "@/constants/platforms";
import type { TPlatform } from "@/typings/social";
import { cn } from "@/utils/common";
import type { DayKey } from "@/utils/date";
import useSession from "@/hooks/auth/useSession";
import DateTimePicker from "@/components/DateTimePicker";
import CaptionEditor from "./CaptionEditor";
import PostPreview, { type IPreviewAccount } from "./PostPreview";
import { MAX_MEDIA, captionLength, postSchema, type PostValues, type TMediaItem } from "../postSchema";

const legend = "mb-2.5 text-sm font-semibold text-ink";

function ruleText(id: TPlatform) {
  const p = PLATFORM_BY_ID[id];
  const limit = `${p.captionLimit.toLocaleString("en-US")} chars`;
  if (p.mediaRequired === "video") return `Needs video · ${limit}`;
  if (p.mediaRequired === "any") return `Needs photo or video · ${limit}`;
  return `Text, photos or video · ${limit}`;
}

/**
 * Author shown in previews. No social account is connected yet, so it's the signed-in user's name
 * (or email name); once accounts connect, previews will show the chosen Page or profile.
 */
function previewAccount(name?: string | null, email?: string | null): IPreviewAccount {
  const local = email?.split("@")[0] ?? "";
  const display = name?.trim() || local || "Your account";
  const parts = display.split(/[\s._-]+/).filter(Boolean);
  return {
    name: display,
    handle: (local || display).toLowerCase().replace(/[^a-z0-9._]/g, "") || "youraccount",
    initials: ((parts[0]?.[0] ?? "Y") + (parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : "")).toUpperCase(),
  };
}

/** Next full hour when the post is for today (so the default isn't already in the past), else 9:00. */
function defaultTime(day: DayKey, today: DayKey) {
  if (day !== today) return "09:00";
  const next = new Date().getHours() + 1;
  return next > 23 ? "23:59" : `${String(next).padStart(2, "0")}:00`;
}

/**
 * The post composer: where (platforms), what (caption, media) and when (the date chip + "Schedule post", or "Post now" in its menu).
 * Account connections and the posts API don't exist yet, so a valid post is NOT saved or sent anywhere,
 * and the form says so plainly instead of pretending it was scheduled.
 */
export default function CreatePostForm({ day, today }: { day: DayKey; today: DayKey }) {
  const form = useForm<PostValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      platforms: [],
      caption: "",
      media: [],
      timing: "schedule",
      scheduledAt: `${day}T${defaultTime(day, today)}`,
    },
  });
  const { errors, isSubmitting } = form.formState;
  const [watchedPlatforms, caption, media] = useWatch({
    control: form.control,
    name: ["platforms", "caption", "media"],
  });
  /** Only networks Socia still supports (a hot reload can leave a removed one, e.g. YouTube, in the form state). */
  const platforms = watchedPlatforms.filter((id) => id in PLATFORM_BY_ID);
  /** Set when a valid post was submitted (and not sent, see below): which action was asked for. */
  const [heldBack, setHeldBack] = useState<PostValues["timing"] | null>(null);
  const { user } = useSession();
  const account = previewAccount(user?.name, user?.email);
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  /** e.g. "GMT+5"; the full IANA name is in the tooltip. */
  const timeZoneShort = new Intl.DateTimeFormat("en-US", {
    timeZoneName: "short",
  })
    .formatToParts(new Date())
    .find((p) => p.type === "timeZoneName")?.value;

  /** Revoke every preview URL when the composer closes. */
  const mediaRef = useRef<TMediaItem[]>([]);
  useEffect(() => {
    mediaRef.current = media;
  }, [media]);
  useEffect(() => () => mediaRef.current.forEach((m) => URL.revokeObjectURL(m.url)), []);

  const setMedia = (next: TMediaItem[]) =>
    form.setValue("media", next, {
      shouldValidate: form.formState.isSubmitted,
    });

  const addFiles = (files: File[]) => {
    if (!files.length) return;
    const added = files
      .filter((f) => f.type.startsWith("image/") || f.type.startsWith("video/"))
      .slice(0, MAX_MEDIA - media.length)
      .map<TMediaItem>((file) => ({
        id: crypto.randomUUID(),
        name: file.name,
        kind: file.type.startsWith("video/") ? "video" : "image",
        url: URL.createObjectURL(file),
        file,
      }));
    setMedia([...media, ...added]);
  };

  const removeFile = (id: string) => {
    const item = media.find((m) => m.id === id);
    if (item) URL.revokeObjectURL(item.url);
    setMedia(media.filter((m) => m.id !== id));
  };

  /** Validates for the chosen action ("now" skips the date check). Nothing can be sent yet, so a valid post is only held back. */
  const submitAs = (as: PostValues["timing"]) => {
    form.setValue("timing", as);
    return form.handleSubmit(() => setHeldBack(as))();
  };
  const length = captionLength(caption);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void submitAs("schedule");
      }}
      noValidate
      onChange={() => setHeldBack(null)}
      className="flex min-h-0 flex-1 flex-col"
    >
      {/* Composer on the left, live preview on the right (stacked, with one scroll, below lg). */}
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
        <div className="flex flex-col gap-6 px-5 py-5 sm:px-8 lg:min-w-0 lg:flex-1 lg:overflow-y-auto">
          {/* Where */}
          <Controller
            control={form.control}
            name="platforms"
            render={({ field, fieldState }) => (
              <fieldset aria-describedby="platforms-hint">
                <legend className={legend}>Post to</legend>
                <div className="-mt-1 mb-3 flex items-start justify-between gap-4">
                  <p id="platforms-hint" className="text-[13px] text-faint">
                    Pick the networks for this post. You&apos;ll choose exact Pages and profiles once accounts are connected.
                  </p>
                  <button
                    type="button"
                    onClick={() => field.onChange(field.value.length === PLATFORMS.length ? [] : PLATFORMS.map((p) => p.id))}
                    className="shrink-0 text-[13px] font-semibold text-brand-fg hover:underline"
                  >
                    {field.value.length === PLATFORMS.length ? "Clear all" : "Select all"}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {PLATFORMS.map((p) => {
                    const checked = field.value.includes(p.id);
                    return (
                      <label
                        key={p.id}
                        title={ruleText(p.id)}
                        className={cn(
                          "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border pr-3.5 pl-1.5 text-[13.5px] font-semibold transition-all select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand",
                          checked
                            ? "border-brand bg-brand-soft text-ink shadow-[0_0_0_3px_var(--color-brand-tint)]"
                            : "border-edge bg-card text-subtle hover:border-line-strong hover:text-ink",
                        )}
                      >
                        <input
                          type="checkbox"
                          name="platforms"
                          value={p.id}
                          checked={checked}
                          onChange={(e) => field.onChange(e.target.checked ? [...field.value, p.id] : field.value.filter((id) => id !== p.id))}
                          onBlur={field.onBlur}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={cn(
                            "inline-flex size-7 items-center justify-center rounded-full transition-colors",
                            checked ? "bg-card shadow-xs" : "bg-surface",
                          )}
                        >
                          <PlatformIcon platform={p.id} size={15} />
                        </span>
                        {p.name}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "-mr-1 inline-flex items-center justify-center overflow-hidden rounded-full bg-brand text-white transition-all",
                            checked ? "size-[18px] opacity-100" : "size-0 opacity-0",
                          )}
                        >
                          <Icon name="check" size={11} strokeWidth={3} />
                        </span>
                      </label>
                    );
                  })}
                </div>
                <FieldError errors={[fieldState.error]} className="mt-2" />
              </fieldset>
            )}
          />

          {/* What */}
          <Field data-invalid={!!errors.caption || !!errors.media} className="flex-1">
            <FieldLabel htmlFor="caption" className="text-sm font-semibold text-ink">
              Caption and media
            </FieldLabel>
            <Controller
              control={form.control}
              name="caption"
              render={({ field }) => (
                <CaptionEditor
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  media={media}
                  onAddFiles={addFiles}
                  onRemoveFile={removeFile}
                  invalid={!!errors.caption || !!errors.media}
                  describedBy="caption-counts caption-error media-hint media-error"
                />
              )}
            />
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1.5">
              <div id="caption-counts" className="flex flex-wrap items-center gap-1.5 text-[12px]">
                {platforms.length === 0 ? (
                  <span className="text-faint">{length.toLocaleString("en-US")} characters</span>
                ) : (
                  platforms.map((id) => {
                    const p = PLATFORM_BY_ID[id];
                    const over = length > p.captionLimit;
                    return (
                      <span
                        key={id}
                        className={cn(
                          "inline-flex h-6 items-center gap-1.5 rounded-md px-1.5 font-medium tabular-nums",
                          over ? "bg-danger-soft text-danger" : "bg-chip text-subtle",
                        )}
                      >
                        <PlatformIcon platform={id} size={11} mono={over} />
                        <span className="sr-only">{p.name}:</span>
                        {length.toLocaleString("en-US")} / {p.captionLimit.toLocaleString("en-US")}
                      </span>
                    );
                  })
                )}
              </div>
              <p id="media-hint" className="text-[12px] text-faint">
                Up to {MAX_MEDIA} images or videos. Instagram needs a photo or video; TikTok needs a video.
              </p>
            </div>
            <FieldError id="caption-error" errors={[errors.caption]} />
            <FieldError id="media-error" errors={[errors.media]} />
          </Field>
        </div>

        <aside
          aria-label="Post preview"
          className="flex flex-col gap-3 border-t border-hair bg-surface px-5 py-5 sm:px-8 lg:w-[460px] lg:shrink-0 lg:overflow-y-auto lg:border-t-0 lg:border-l lg:px-6"
        >
          <h3 className="text-sm font-semibold text-ink">Preview</h3>
          <PostPreview platforms={platforms} account={account} caption={caption} media={media} />
        </aside>
      </div>

      {/* When + actions, on one line: date/time chip on the left; "Schedule post" with a "Post now" option on the right. */}
      <div className="flex flex-col gap-3 border-t border-hair bg-surface-2 px-5 py-4 sm:px-8">
        {heldBack && (
          <Alert variant="warning">
            <AlertTitle className="font-semibold">Not {heldBack === "now" ? "posted" : "scheduled"}</AlertTitle>
            <AlertDescription>
              Your post looks good, but publishing isn&apos;t connected yet. Nothing was saved or sent to any platform. It will work once account
              connections are live.
            </AlertDescription>
          </Alert>
        )}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <Controller
              control={form.control}
              name="scheduledAt"
              render={({ field }) => (
                <DateTimePicker
                  id="post-scheduled-at"
                  value={field.value}
                  onChange={(v) => {
                    field.onChange(v);
                    setHeldBack(null);
                  }}
                  onBlur={field.onBlur}
                  minDay={today}
                  invalid={!!errors.scheduledAt}
                  describedBy="post-tz post-scheduled-at-error"
                />
              )}
            />
            <span id="post-tz" className="text-[12px] text-faint" title={timeZone.replace(/_/g, " ")}>
              {timeZoneShort}
            </span>
          </div>

          <div className="ml-auto flex items-center gap-2.5">
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <div className="flex">
              <Button type="submit" disabled={isSubmitting} className="rounded-r-none">
                <Icon name="clock" size={16} />
                Schedule post
              </Button>
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <Button
                    type="button"
                    size="icon"
                    disabled={isSubmitting}
                    aria-label="More publishing options"
                    className="w-10 rounded-l-none border-l border-l-white/25 data-[state=open]:bg-brand-600"
                  >
                    <Icon name="chevron" size={16} strokeWidth={2.2} />
                  </Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content
                    align="end"
                    side="top"
                    sideOffset={6}
                    className="z-[60] min-w-[220px] rounded-xl border border-edge bg-card p-1 shadow-pop data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
                  >
                    <DropdownMenu.Item
                      onSelect={() => submitAs("now")}
                      className="flex cursor-pointer items-start gap-2.5 rounded-lg px-2.5 py-2 outline-none data-[highlighted]:bg-chip"
                    >
                      <Icon name="send" size={16} className="mt-0.5 shrink-0 text-brand-fg" />
                      <span className="flex flex-col leading-[1.3]">
                        <span className="text-[13.5px] font-semibold text-ink">Post now</span>
                        <span className="text-[12px] text-faint">Publish right away instead of scheduling</span>
                      </span>
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            </div>
          </div>
        </div>
        <FieldError id="post-scheduled-at-error" errors={[errors.scheduledAt]} className="-mt-1" />
      </div>
    </form>
  );
}
