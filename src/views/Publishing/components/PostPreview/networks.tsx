"use client";

import type { ReactNode } from "react";
import {
  Bookmark,
  ChartNoAxesColumn,
  Ellipsis,
  Globe,
  Heart,
  MessageCircle,
  Music2,
  Repeat2,
  Send,
  Share,
  ThumbsUp,
} from "lucide-react";
import { PLATFORM_BY_ID } from "@/constants/platforms";
import type { TPlatform } from "@/typings/social";
import { cn } from "@/utils/common";
import { Avatar, EMPTY_CAPTION, MediaCarousel, MediaGrid, MediaTile, MissingMedia, RichText, Truncated, type IPreviewProps } from "./parts";

/*
 * Approximate feed renderings, one per network: layout, where captions get cut, how media is arranged.
 * They're illustrations to catch problems before posting, not pixel copies of each app.
 */

const card = "overflow-hidden rounded-xl border border-edge bg-card text-ink shadow-xs";

function Caption({ caption, children }: { caption: string; children: ReactNode }) {
  return caption.trim() ? <>{children}</> : <p className="text-faint">{EMPTY_CAPTION}</p>;
}

function Action({ icon, label }: { icon: ReactNode; label?: string }) {
  return (
    <span className="inline-flex flex-1 items-center justify-center gap-1.5 py-2 text-[12.5px] font-semibold text-faint">
      {icon}
      {label}
    </span>
  );
}

function FacebookPreview({ account, caption, media }: IPreviewProps) {
  return (
    <div className={card}>
      <div className="flex items-center gap-2.5 px-3 pt-3">
        <Avatar account={account} className="size-9" />
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[13.5px] font-semibold">{account.name}</span>
          <span className="inline-flex items-center gap-1 text-[11.5px] text-faint">
            Just now · <Globe size={11} />
          </span>
        </span>
        <Ellipsis size={18} className="text-faint" />
      </div>
      <div className="px-3 pt-2.5 pb-3 text-[14px] leading-[1.4]">
        <Caption caption={caption}>
          <Truncated text={caption} limit={250} lines={5} more="See more" linkClass="text-[#385898] dark:text-[#8ab4f8]" moreClass="text-faint font-semibold" />
        </Caption>
      </div>
      <MediaGrid media={media} />
      <div className="mx-3 flex border-t border-line">
        <Action icon={<ThumbsUp size={16} />} label="Like" />
        <Action icon={<MessageCircle size={16} />} label="Comment" />
        <Action icon={<Share size={16} />} label="Share" />
      </div>
    </div>
  );
}

function InstagramPreview({ account, caption, media }: IPreviewProps) {
  return (
    <div className={card}>
      <div className="flex items-center gap-2.5 px-3 py-2.5">
        <span className="rounded-full bg-[conic-gradient(from_200deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)] p-[2px]">
          <Avatar account={account} className="size-7 ring-2 ring-card" />
        </span>
        <span className="flex-1 truncate text-[13px] font-semibold">{account.handle}</span>
        <Ellipsis size={18} />
      </div>
      {media.length ? (
        <MediaCarousel media={media} />
      ) : (
        <MissingMedia className="aspect-square">
          Instagram needs a photo or video.
          <span className="font-normal">Add one in the editor to post here.</span>
        </MissingMedia>
      )}
      <div className="flex items-center gap-3.5 px-3 pt-2.5">
        <Heart size={21} />
        <MessageCircle size={21} className="-scale-x-100" />
        <Send size={20} />
        <Bookmark size={21} className="ml-auto" />
      </div>
      <div className="px-3 pt-2 pb-3 text-[13px] leading-[1.45]">
        <Caption caption={caption}>
          <Truncated
            text={caption}
            limit={125}
            lines={2}
            more="more"
            prefix={<span className="mr-1 font-semibold">{account.handle}</span>}
            linkClass="text-[#00376b] dark:text-[#e0f1ff]"
            moreClass="text-faint"
          />
        </Caption>
      </div>
    </div>
  );
}

function LinkedInPreview({ account, caption, media }: IPreviewProps) {
  return (
    <div className={card}>
      <div className="flex items-start gap-2.5 px-3 pt-3">
        <Avatar account={account} className="size-11" />
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[13.5px] font-semibold">{account.name}</span>
          <span className="block truncate text-[11.5px] text-faint">Your headline</span>
          <span className="inline-flex items-center gap-1 text-[11.5px] text-faint">
            Now · <Globe size={11} />
          </span>
        </span>
        <Ellipsis size={18} className="text-faint" />
      </div>
      <div className="px-3 pt-2.5 pb-3 text-[13.5px] leading-[1.45]">
        <Caption caption={caption}>
          <Truncated text={caption} limit={210} lines={3} more="see more" linkClass="text-[#0a66c2] dark:text-[#71b7fb] font-semibold" moreClass="text-faint" />
        </Caption>
      </div>
      <MediaGrid media={media} />
      <div className="mx-2 flex border-t border-hair">
        <Action icon={<ThumbsUp size={16} />} label="Like" />
        <Action icon={<MessageCircle size={16} />} label="Comment" />
        <Action icon={<Repeat2 size={16} />} label="Repost" />
        <Action icon={<Send size={15} />} label="Send" />
      </div>
    </div>
  );
}

function TikTokPreview({ account, caption, media }: IPreviewProps) {
  const video = media.find((m) => m.kind === "video");
  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-[22px] bg-black text-white shadow-pop">
      {video ? (
        <MediaTile item={video} className="absolute inset-0 size-full" />
      ) : (
        <span className="absolute inset-x-0 top-1/3 flex flex-col items-center gap-1 px-16 text-center text-[12.5px] text-white/80">
          <span className="font-semibold text-white">TikTok needs a video.</span>
          Add one in the editor to post here.
        </span>
      )}
      <span className="absolute right-2.5 bottom-24 flex flex-col items-center gap-4 text-[11px] font-semibold drop-shadow">
        <Avatar account={account} className="size-10 ring-2 ring-white" />
        <span className="flex flex-col items-center gap-0.5">
          <Heart size={26} fill="currentColor" />0
        </span>
        <span className="flex flex-col items-center gap-0.5">
          <MessageCircle size={25} fill="currentColor" />0
        </span>
        <span className="flex flex-col items-center gap-0.5">
          <Share size={24} />
          Share
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3.5 pt-12 pb-4 pr-16 text-[12.5px] leading-[1.4] drop-shadow">
        <span className="font-semibold">@{account.handle}</span>
        <span className="line-clamp-3 break-words whitespace-pre-wrap">
          {caption.trim() ? <RichText text={caption} linkClass="font-semibold" /> : <span className="text-white/60">{EMPTY_CAPTION}</span>}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11.5px]">
          <Music2 size={13} /> Original sound - {account.handle}
        </span>
      </span>
    </div>
  );
}

function XPreview({ account, caption, media }: IPreviewProps) {
  const chars = [...caption];
  const limit = PLATFORM_BY_ID.x.captionLimit;
  return (
    <div className={cn(card, "flex gap-2.5 px-3 pt-3 pb-1.5")}>
      <Avatar account={account} className="size-10" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1 text-[13.5px] leading-tight">
          <span className="truncate font-bold">{account.name}</span>
          <span className="truncate text-faint">@{account.handle} · now</span>
          <Ellipsis size={17} className="ml-auto shrink-0 text-faint" />
        </div>
        <div className="mt-1 text-[14px] leading-[1.4] break-words whitespace-pre-wrap">
          <Caption caption={caption}>
            <RichText text={chars.slice(0, limit).join("")} linkClass="text-[#1d9bf0]" />
            {chars.length > limit && (
              <mark title="Over X's 280 character limit" className="rounded-sm bg-danger-soft text-danger">
                {chars.slice(limit).join("")}
              </mark>
            )}
          </Caption>
        </div>
        {media.length > 0 && (
          <div className="mt-2.5">
            <MediaGrid media={media} rounded="rounded-2xl border border-line" />
          </div>
        )}
        <div className="mt-1 flex justify-between text-faint">
          {[MessageCircle, Repeat2, Heart, ChartNoAxesColumn].map((I, i) => (
            <span key={i} className="inline-flex items-center gap-1 py-2 text-[12px]">
              <I size={16} />
            </span>
          ))}
          <span className="inline-flex items-center gap-3 py-2">
            <Bookmark size={16} />
            <Share size={16} />
          </span>
        </div>
      </div>
    </div>
  );
}

function ThreadsPreview({ account, caption, media }: IPreviewProps) {
  return (
    <div className={cn(card, "flex gap-2.5 px-3 pt-3 pb-2")}>
      <Avatar account={account} className="size-9" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 text-[13.5px]">
          <span className="truncate font-semibold">{account.handle}</span>
          <span className="text-faint">now</span>
          <Ellipsis size={17} className="ml-auto shrink-0" />
        </div>
        <div className="mt-0.5 text-[14px] leading-[1.45] break-words whitespace-pre-wrap">
          <Caption caption={caption}>
            <RichText text={caption} linkClass="text-[#0095f6]" />
          </Caption>
        </div>
        {media.length > 0 && (
          <div className="-mr-3 mt-2.5 flex gap-1.5 overflow-x-auto pr-3 pb-1">
            {media.map((m) => (
              <MediaTile key={m.id} item={m} rounded="rounded-lg" className={cn("shrink-0", media.length === 1 ? "aspect-[4/5] w-full" : "h-[190px] w-[150px]")} />
            ))}
          </div>
        )}
        <div className="mt-1 flex gap-4 py-2">
          <Heart size={19} />
          <MessageCircle size={19} className="-scale-x-100" />
          <Repeat2 size={19} />
          <Send size={18} />
        </div>
      </div>
    </div>
  );
}

export const NETWORK_PREVIEW: Record<TPlatform, (props: IPreviewProps) => ReactNode> = {
  facebook: FacebookPreview,
  instagram: InstagramPreview,
  linkedin: LinkedInPreview,
  tiktok: TikTokPreview,
  x: XPreview,
  threads: ThreadsPreview,
};
