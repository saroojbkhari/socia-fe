"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { cn } from "@/utils/common";
import type { TMediaItem } from "../../postSchema";

/** Who the preview shows as the author. Accounts aren't connected yet, so this comes from the signed-in user. */
export interface IPreviewAccount {
  name: string;
  handle: string;
  initials: string;
}

export interface IPreviewProps {
  account: IPreviewAccount;
  caption: string;
  media: TMediaItem[];
}

export function Avatar({ account, className }: { account: IPreviewAccount; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-flex shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-semibold text-white", className)}
    >
      {account.initials}
    </span>
  );
}

const TOKEN = /(#[\p{L}\p{N}_]+|@[\p{L}\p{N}_.]+|https?:\/\/[^\s]+)/gu;

/** Caption text as networks render it: line breaks kept, hashtags / mentions / links coloured. */
export function RichText({ text, linkClass = "text-[#385898] dark:text-[#8ab4f8]" }: { text: string; linkClass?: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className={linkClass}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/**
 * Caption cut after `limit` characters (or `lines` lines) with the network's "more" link, which expands it,
 * the way the feed does.
 */
export function Truncated({
  text,
  limit,
  lines = Infinity,
  more,
  prefix,
  linkClass,
  moreClass = "text-faint",
}: {
  text: string;
  limit: number;
  lines?: number;
  more: string;
  prefix?: ReactNode;
  linkClass?: string;
  moreClass?: string;
}) {
  const [open, setOpen] = useState(false);
  const chars = [...text];
  let cut = Math.min(chars.length, limit);
  const lineBreaks = chars.slice(0, cut).reduce<number[]>((acc, c, i) => (c === "\n" ? [...acc, i] : acc), []);
  if (lineBreaks.length >= lines) cut = lineBreaks[lines - 1];
  const truncated = !open && cut < chars.length;

  return (
    <p className="break-words whitespace-pre-wrap">
      {prefix}
      <RichText text={truncated ? chars.slice(0, cut).join("").trimEnd() : text} linkClass={linkClass} />
      {truncated && (
        <>
          …{" "}
          <button type="button" onClick={() => setOpen(true)} className={cn("font-medium hover:underline", moreClass)}>
            {more}
          </button>
        </>
      )}
    </p>
  );
}

/** One image or video tile. Videos show a play badge (they're previewed muted, first frame). */
export function MediaTile({ item, className, rounded = "" }: { item: TMediaItem; className?: string; rounded?: string }) {
  return (
    <span className={cn("relative block overflow-hidden bg-chip", rounded, className)}>
      {item.kind === "image" ? (
        // eslint-disable-next-line @next/next/no-img-element -- local blob: preview
        <img src={item.url} alt="" className="size-full object-cover" />
      ) : (
        <>
          <video src={item.url} muted playsInline preload="metadata" className="size-full object-cover" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-black/55 text-white">
              <Play size={18} fill="currentColor" />
            </span>
          </span>
        </>
      )}
    </span>
  );
}

/** Feed grid used by Facebook, LinkedIn and X: 1 large, 2 side by side, 3 as one + two, 4+ as 2×2 with "+N". */
export function MediaGrid({ media, gap = "gap-0.5", rounded = "" }: { media: TMediaItem[]; gap?: string; rounded?: string }) {
  if (!media.length) return null;
  const shown = media.slice(0, 4);
  const extra = media.length - shown.length;

  if (shown.length === 1) return <MediaTile item={shown[0]} className="aspect-[4/3] w-full" rounded={rounded} />;
  if (shown.length === 2)
    return (
      <span className={cn("grid grid-cols-2 overflow-hidden", gap, rounded)}>
        {shown.map((m) => (
          <MediaTile key={m.id} item={m} className="aspect-[4/5]" />
        ))}
      </span>
    );
  if (shown.length === 3)
    return (
      <span className={cn("grid aspect-[4/3] grid-cols-2 grid-rows-2 overflow-hidden", gap, rounded)}>
        <MediaTile item={shown[0]} className="row-span-2" />
        <MediaTile item={shown[1]} />
        <MediaTile item={shown[2]} />
      </span>
    );
  return (
    <span className={cn("grid aspect-square grid-cols-2 grid-rows-2 overflow-hidden", gap, rounded)}>
      {shown.map((m, i) => (
        <span key={m.id} className="relative">
          <MediaTile item={m} className="size-full" />
          {i === 3 && extra > 0 && (
            <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-2xl font-semibold text-white">+{extra}</span>
          )}
        </span>
      ))}
    </span>
  );
}

/** Swipeable-looking carousel (Instagram): one square at a time, arrows, dots and a "1/3" counter. */
export function MediaCarousel({ media, aspect = "aspect-square" }: { media: TMediaItem[]; aspect?: string }) {
  const [index, setIndex] = useState(0);
  const i = Math.min(index, media.length - 1);
  if (!media.length) return null;

  const arrow = "absolute top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-ink shadow-xs";
  return (
    <span className={cn("relative block w-full", aspect)}>
      <MediaTile item={media[i]} className="size-full" />
      {media.length > 1 && (
        <>
          <span className="absolute top-2.5 right-2.5 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-white">
            {i + 1}/{media.length}
          </span>
          {i > 0 && (
            <button type="button" aria-label="Previous media" onClick={() => setIndex(i - 1)} className={cn(arrow, "left-2")}>
              <ChevronLeft size={16} />
            </button>
          )}
          {i < media.length - 1 && (
            <button type="button" aria-label="Next media" onClick={() => setIndex(i + 1)} className={cn(arrow, "right-2")}>
              <ChevronRight size={16} />
            </button>
          )}
          <span aria-hidden="true" className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1">
            {media.map((m, d) => (
              <span key={m.id} className={cn("size-1.5 rounded-full", d === i ? "bg-white" : "bg-white/50")} />
            ))}
          </span>
        </>
      )}
    </span>
  );
}

/** Shown where a network needs media the post doesn't have yet. */
export function MissingMedia({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "flex w-full flex-col items-center justify-center gap-1 border-y border-dashed border-warning-line bg-warning-soft px-6 text-center text-[12.5px] font-medium text-warning",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Faint stand-in while the caption is empty. */
export const EMPTY_CAPTION = "Your caption will appear here.";
