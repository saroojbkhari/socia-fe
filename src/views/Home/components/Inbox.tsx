import type { ReactNode } from "react";
import Icon from "@/components/Icon";
import { inboxConversations, type InboxConversation } from "@/constants/home";
import { cn } from "@/utils/common";
import { Avatar, Mockup, PlatformCode, SplitIntro } from "./parts";

function FilterRow({ label, count, active, dot, code, hash }: { label: string; count?: number; active?: boolean; dot?: string; code?: string; hash?: boolean }) {
  return (
    <span
      className={cn(
        "flex h-[30px] w-full items-center gap-2 rounded-[7px] px-2 text-[13px]",
        active ? "border border-line bg-card font-semibold text-ink shadow-xs" : "font-medium text-subtle",
      )}
    >
      {dot && <span className={cn("size-[7px] rounded-full", dot)} />}
      {code && <PlatformCode code={code} className="bg-chip" />}
      {hash && <span className="font-mono text-xs text-faint">#</span>}
      {label}
      {count !== undefined && <span className={cn("ml-auto text-xs text-faint", active && "font-medium")}>{count}</span>}
    </span>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <span className="flex flex-col gap-0.5">
      <span className="px-2 pb-1 text-[11px] font-semibold tracking-[0.06em] text-faint uppercase">{title}</span>
      {children}
    </span>
  );
}

const TAG_STYLE = {
  lead: "bg-card text-brand-fg ring-1 ring-inset ring-brand-line",
  neutral: "bg-chip text-subtle",
  positive: "bg-success-soft text-success",
};

function ConversationRow({ c, last }: { c: InboxConversation; last: boolean }) {
  return (
    <li className={cn("flex gap-2.5 px-3.5 py-3", !last && "border-b border-chip", c.selected && "bg-brand-soft")}>
      <Avatar initials={c.initials} tone={c.tone} className="size-8 text-xs" />
      <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
        <span className="flex items-center gap-1.5">
          <span className={cn("truncate text-[13px] text-ink", c.unread ? "font-semibold" : "font-medium")}>{c.name}</span>
          <PlatformCode code={c.platform} className={c.selected ? "bg-card" : "bg-chip"} />
          <span className="ml-auto text-[11.5px] whitespace-nowrap text-faint">{c.time}</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="min-w-0 flex-1 truncate text-[12.5px] text-subtle">{c.preview}</span>
          {c.unread && <span className="size-2 shrink-0 rounded-full bg-brand" />}
        </span>
        {(c.tag || c.assignee) && (
          <span className="flex items-center gap-1.5 pt-0.5">
            {c.tag && (
              <span className={cn("inline-flex h-5 items-center gap-1 rounded-md px-[7px] text-[11px] font-semibold", TAG_STYLE[c.tag.kind])}>
                {c.tag.kind !== "neutral" && <Icon name="sparkle" size={11} strokeWidth={2} />}
                {c.tag.label}
              </span>
            )}
            {c.assignee && <Avatar initials={c.assignee.initials} tone={c.assignee.tone} className="ml-auto size-5 text-[8.5px] font-bold" />}
          </span>
        )}
      </span>
    </li>
  );
}

function Bubble({ from, children, meta }: { from: "customer" | "team"; children: ReactNode; meta: string }) {
  const team = from === "team";
  return (
    <span className={cn("flex max-w-[78%] flex-col gap-1", team ? "items-end self-end" : "self-start")}>
      <span
        className={cn(
          "px-3.5 py-2.5 text-[13.5px] leading-normal",
          team ? "rounded-[16px_16px_6px_16px] bg-brand text-white" : "rounded-[16px_16px_16px_6px] bg-chip text-body",
        )}
      >
        {children}
      </span>
      <span className={cn("text-[11px] text-faint", team ? "pr-1" : "pl-1")}>{meta}</span>
    </span>
  );
}

function InboxMockup() {
  return (
    <Mockup label="Unified inbox with an Instagram conversation open" className="flex flex-wrap shadow-[0_1px_2px_rgba(16,18,27,0.04),0_32px_64px_-32px_rgba(16,18,27,0.22)]">
      {/* Filters */}
      <span className="hidden flex-[0_0_208px] flex-col gap-[18px] border-r border-hair bg-surface-2 px-3 py-4 md:flex">
        <span className="px-2 pt-0.5 font-display text-base font-semibold tracking-[-0.01em] text-ink">Inbox</span>
        <span className="flex flex-col gap-0.5">
          <FilterRow label="All conversations" count={24} />
          <FilterRow label="Assigned to me" count={7} active />
          <FilterRow label="Unassigned" count={5} />
        </span>
        <FilterGroup title="Status">
          <FilterRow label="Open" count={14} dot="bg-success-dot" />
          <FilterRow label="Pending" count={6} dot="bg-warning-dot" />
          <FilterRow label="Resolved" dot="bg-faint" />
        </FilterGroup>
        <FilterGroup title="Platforms">
          <FilterRow label="Facebook" code="FB" />
          <FilterRow label="Instagram" code="IG" />
        </FilterGroup>
        <FilterGroup title="Tags">
          <FilterRow label="Order" hash />
          <FilterRow label="Sales lead" hash />
          <FilterRow label="Feedback" hash />
        </FilterGroup>
      </span>

      {/* Conversation list */}
      <span className="flex min-w-0 flex-[1_1_320px] flex-col border-r border-hair">
        <span className="border-b border-hair p-3">
          <span className="flex h-[34px] items-center gap-2 rounded-[9px] border border-line bg-card px-2.5 text-[13px] text-faint">
            <Icon name="search" size={15} />
            Search conversations
          </span>
        </span>
        <span className="flex h-10 items-center gap-[18px] border-b border-hair px-3.5 text-[12.5px]">
          <span className="-mb-px inline-flex h-10 items-center font-semibold text-ink shadow-[inset_0_-2px_0_#0B0C10]">Open · 14</span>
          <span className="font-medium text-faint">Pending · 6</span>
          <span className="font-medium text-faint">Resolved</span>
        </span>
        <ul className="flex flex-col">
          {inboxConversations.map((c, i) => (
            <ConversationRow key={c.name} c={c} last={i === inboxConversations.length - 1} />
          ))}
        </ul>
      </span>

      {/* Thread */}
      <span className="flex min-w-0 flex-[999_1_420px] flex-col">
        <span className="flex flex-wrap items-center justify-between gap-3 border-b border-hair px-[18px] py-3">
          <span className="flex min-w-0 items-center gap-3">
            <Avatar initials="AK" tone={0} className="size-9 text-[13px]" />
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="text-[14.5px] font-semibold text-ink">Amira Khan</span>
              <span className="flex items-center gap-1.5 text-xs text-faint">
                <PlatformCode code="IG" className="bg-chip" />
                Instagram · @harborcoffee
              </span>
            </span>
          </span>
          <span className="flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-ink">
            <span className="inline-flex h-8 items-center gap-1.5 rounded-[9px] border border-edge bg-card pr-2 pl-1.5">
              <Avatar initials="MR" tone={5} className="size-5 text-[8.5px] font-bold" />
              Maya R.
              <Icon name="chevron" size={13} className="text-faint" />
            </span>
            <span className="inline-flex h-8 items-center gap-1.5 rounded-[9px] border border-edge bg-card pr-2 pl-2.5">
              <span className="size-[7px] rounded-full bg-success-dot" />
              Open
              <Icon name="chevron" size={13} className="text-faint" />
            </span>
            <span className="inline-flex h-8 items-center gap-1.5 rounded-[9px] bg-ink px-3 font-semibold text-on-ink">
              <Icon name="check" size={14} strokeWidth={2.2} />
              Resolve
            </span>
          </span>
        </span>
        <span className="flex flex-1 flex-col gap-3 px-5 py-[18px]">
          <span className="self-center text-[11.5px] font-medium text-faint">Today</span>
          <Bubble from="customer" meta="10:42">
            Hi! Do you ship the Winter Reserve? I&apos;d love to send three bags to family as gifts.
          </Bubble>
          <Bubble from="team" meta="Maya R. · 10:44 · Seen">
            Hi Amira! We do, and we can gift-wrap all three. Want me to set that up for you?
          </Bubble>
          <Bubble from="customer" meta="10:46">
            Yes please! Can they arrive before the 20th?
          </Bubble>
          <span className="flex flex-col gap-1 rounded-[10px] border border-warning-line bg-warning-soft px-3 py-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-warning">
              <Icon name="lock" size={13} />
              Internal note · only your team can see this
            </span>
            <span className="text-[13px] leading-normal text-body">
              <span className="font-semibold">@Daniel</span> can you confirm the courier cut-off for gift orders before I reply?
            </span>
          </span>
        </span>
        <span className="flex flex-col gap-2.5 border-t border-hair px-4 pt-3 pb-3.5">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[10px] bg-brand-soft px-3 py-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-brand-fg">
              <Icon name="sparkle" size={13} />
              Suggested reply
            </span>
            <span className="min-w-0 flex-[1_1_240px] text-[12.5px] leading-[1.45] text-body">
              Absolutely. Let me check delivery dates for you, and I&apos;ll send a checkout link shortly.
            </span>
            <span className="inline-flex h-7 items-center rounded-[7px] bg-card px-2.5 text-xs font-semibold text-brand-fg ring-1 ring-inset ring-brand-line">Use reply</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="flex h-10 min-w-0 flex-1 items-center rounded-[10px] border border-edge bg-card px-3 text-[13px] text-faint">Reply on Instagram…</span>
            <span className="inline-flex size-10 items-center justify-center rounded-[10px] border border-edge bg-card text-subtle">
              <Icon name="note" size={16} />
            </span>
            <span className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-brand px-3.5 text-[13px] font-semibold text-white">
              <Icon name="send" size={15} />
              Send
            </span>
          </span>
        </span>
      </span>
    </Mockup>
  );
}

export default function Inbox() {
  return (
    <section id="inbox" aria-labelledby="inbox-title" className="scroll-mt-4 border-y border-brand-tint/70 bg-wash">
      <div className="container-page flex flex-col gap-12 py-[clamp(72px,7vw,88px)]">
        <SplitIntro
          id="inbox-title"
          eyebrow="Unified inbox"
          title="Answer every customer from one inbox."
          lead="Messages from your Facebook Pages and Instagram professional accounts land in one shared inbox. Reply without switching apps, assign conversations, add notes and tags, and track each one from open to resolved."
        />
        <InboxMockup />
      </div>
    </section>
  );
}
