import type { ReactNode } from "react";
import Link from "next/link";
import { routes } from "@/config/site";
import Icon, { type IconName } from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/common";
import { Avatar, Mockup, PlatformCode } from "./parts";

/** Product sidebar as drawn in the mockup (mirrors the real app navigation). */
const SIDEBAR: { label: string; icon: IconName; badge?: { value: string; strong?: boolean } }[] = [
  { label: "Content calendar", icon: "calendar" },
  { label: "Unified inbox", icon: "inbox", badge: { value: "12", strong: true } },
  { label: "Comments", icon: "comment", badge: { value: "5" } },
  { label: "Analytics", icon: "chart" },
  { label: "AI assistant", icon: "sparkle" },
];

function NavRow({ icon, label, children, className }: { icon: IconName; label: string; children?: ReactNode; className?: string }) {
  return (
    <span className={cn("flex h-[34px] items-center gap-2.5 rounded-lg px-2.5 text-subtle", className)}>
      <Icon name={icon} size={17} />
      {label}
      {children}
    </span>
  );
}

/** Coffee-bag product shot, drawn in CSS so the mockup has no image dependency. */
function CoffeeCup({ size }: { size: "sm" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className={cn("flex items-center justify-center rounded-full bg-[#F5EDE2]", lg ? "size-[156px] shadow-[0_14px_30px_rgba(74,48,28,0.28)]" : "size-11 shadow-[0_4px_10px_rgba(74,48,28,0.25)]")}>
      <span className={cn("flex flex-col items-center justify-center rounded-full bg-[#7A5236]", lg ? "size-[122px] gap-[3px]" : "size-[34px] gap-px")}>
        <span className={cn("rounded-full bg-[#F1E4D1]", lg ? "h-[13px] w-5" : "h-1 w-1.5")} />
        <span className={cn("rounded-full bg-[#F1E4D1]", lg ? "h-5 w-[34px]" : "h-1.5 w-2.5")} />
        <span className={cn("rounded-full bg-[#F1E4D1]", lg ? "h-7 w-[50px]" : "h-2 w-[15px]")} />
      </span>
    </span>
  );
}

function AccountChip({ code, name, selected }: { code: string; name: string; selected?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-[10px] border pr-2.5 pl-1.5 text-[13px] font-medium",
        selected ? "border-brand-line bg-brand-soft text-ink" : "border-edge bg-card pr-3 text-subtle",
      )}
    >
      <PlatformCode code={code} size="sm" className="border border-edge bg-card text-ink" />
      {name}
      {selected && <Icon name="check" size={14} strokeWidth={2.4} className="text-brand-fg" />}
    </span>
  );
}

function ComposerMockup() {
  return (
    <Mockup label="Socia post composer with one post scheduled to Facebook and Instagram" className="mt-16">
      {/* Top bar */}
      <div className="flex h-[52px] items-center justify-between gap-4 border-b border-hair pr-3.5 pl-2.5">
        <span className="inline-flex h-9 items-center gap-2 px-2.5 pl-1.5 text-[13.5px] font-semibold text-ink">
          <span className="inline-flex size-6 items-center justify-center rounded-[7px] bg-[#2F3B33] text-[10px] leading-none font-bold text-[#F4EEE3]">HC</span>
          Harbor Coffee Co.
          <Icon name="chevron" size={14} className="text-faint" />
        </span>
        <span className="hidden h-[34px] flex-[0_1_360px] items-center gap-2 rounded-[9px] border border-line bg-surface-2 pr-2 pl-2.5 text-faint md:flex">
          <Icon name="search" size={15} />
          <span className="flex-1 truncate text-[13px]">Search posts, conversations and people</span>
          <span className="rounded-[5px] border border-line bg-card px-1.5 py-px font-mono text-[11px]">⌘K</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="relative inline-flex size-9 items-center justify-center text-subtle">
            <Icon name="bell" size={18} />
            <span className="absolute top-[7px] right-2 size-[9px] rounded-full border-2 border-white bg-brand" />
          </span>
          <Avatar initials="MR" tone={5} className="size-[30px] text-[11.5px]" />
        </span>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden flex-[0_0_224px] flex-col justify-between gap-4 border-r border-hair bg-surface-2 px-3 py-3.5 text-[13.5px] font-medium md:flex">
          <div className="flex flex-col gap-0.5">
            <NavRow icon="grid" label="Overview" />
            <NavRow icon="share" label="Social accounts" />
            <NavRow icon="pen" label="Publishing" className="text-ink">
              <Icon name="chevron" size={14} className="ml-auto text-faint" />
            </NavRow>
            <span className="flex flex-col gap-0.5 pl-[27px]">
              <span className="flex h-8 items-center rounded-lg border border-edge bg-card px-2.5 font-semibold text-ink shadow-xs">Create post</span>
              <span className="flex h-8 items-center justify-between rounded-lg px-2.5 text-subtle">
                Scheduled posts<span className="text-xs text-faint">18</span>
              </span>
              <span className="flex h-8 items-center justify-between rounded-lg px-2.5 text-subtle">
                Drafts<span className="text-xs text-faint">6</span>
              </span>
              <span className="flex h-8 items-center rounded-lg px-2.5 text-subtle">Published posts</span>
            </span>
            {SIDEBAR.map((item) => (
              <NavRow key={item.label} icon={item.icon} label={item.label}>
                {item.badge && (
                  <span
                    className={cn(
                      "ml-auto inline-flex h-5 items-center rounded-full px-[7px] text-[11px] font-semibold",
                      item.badge.strong ? "bg-brand text-white" : "bg-chip text-subtle",
                    )}
                  >
                    {item.badge.value}
                  </span>
                )}
              </NavRow>
            ))}
          </div>
          <div className="flex flex-col gap-0.5 border-t border-hair pt-3">
            <NavRow icon="team" label="Team management" />
            <NavRow icon="sliders" label="Settings" />
          </div>
        </div>

        <div className="flex min-w-0 flex-auto flex-wrap">
          {/* Composer */}
          <div className="flex min-w-0 flex-[999_1_440px] flex-col gap-[18px] px-5 pt-[22px] pb-6 sm:px-7">
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">Create post</span>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] text-faint">
                <Icon name="check" size={14} strokeWidth={2.2} className="text-success" />
                Draft saved
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <AccountChip code="FB" name="Harbor Coffee" selected />
              <AccountChip code="IG" name="@harborcoffee" selected />
              <AccountChip code="LI" name="Harbor Coffee" />
              <span className="inline-flex size-9 items-center justify-center rounded-[10px] border border-dashed border-dash bg-card text-faint">
                <Icon name="plus" size={16} />
              </span>
            </div>
            <div className="flex items-end justify-between gap-3 border-b border-hair">
              <span className="flex gap-5 text-[13.5px] font-medium text-faint">
                <span className="h-9 leading-9">Original</span>
                <span className="h-9 leading-9">Facebook</span>
                <span className="-mb-px inline-flex h-9 items-center gap-1.5 font-semibold text-ink shadow-[inset_0_-2px_0_#0B0C10]">
                  Instagram
                  <span className="size-1.5 rounded-full bg-brand" />
                </span>
              </span>
              <span className="hidden pb-2.5 text-[12.5px] text-faint sm:inline">Caption customized for Instagram</span>
            </div>
            <div className="flex flex-col gap-3 rounded-xl border border-edge bg-card p-4">
              <p className="text-sm leading-[1.6] text-body">
                Winter Reserve is back. Small-batch, slow-roasted and only around until the beans run out. Find it in store and online from Friday at 7am.
              </p>
              <p className="text-sm leading-[1.6] text-brand-fg">#winterreserve #harborcoffee #specialtycoffee</p>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="flex size-16 items-center justify-center rounded-[10px] bg-[#D8C3A5]">
                  <CoffeeCup size="sm" />
                </span>
                <span className="flex size-16 items-center justify-center rounded-[10px] bg-[#2F3B33]">
                  <span className="flex h-[42px] w-[30px] flex-col items-center justify-center gap-1 rounded-[4px_4px_7px_7px] bg-[#D9C6A5] shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
                    <span className="h-2.5 w-[18px] rounded-[2px] bg-[#F5EFE4]" />
                    <span className="h-0.5 w-3 rounded-[2px] bg-[#8C6B4A]" />
                  </span>
                </span>
                <span className="inline-flex size-16 items-center justify-center rounded-[10px] border border-dashed border-dash bg-surface-2 text-faint">
                  <Icon name="plus" size={18} />
                </span>
                <span className="ml-1.5 inline-flex items-center gap-1.5 text-[12.5px] text-success">
                  <Icon name="checkCircle" size={15} />
                  Image sizes fit both feeds
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-hair pt-3">
                <span className="flex items-center gap-0.5 text-faint">
                  <span className="inline-flex size-[30px] items-center justify-center">
                    <Icon name="image" size={17} />
                  </span>
                  <span className="inline-flex size-[30px] items-center justify-center">
                    <Icon name="hash" size={17} />
                  </span>
                  <span className="ml-1.5 inline-flex h-[30px] items-center gap-1.5 rounded-lg bg-brand-soft px-2.5 text-[12.5px] font-semibold whitespace-nowrap text-brand-fg">
                    <Icon name="sparkle" size={15} />
                    Rewrite with AI
                  </span>
                </span>
                <span className="font-mono text-[11.5px] text-faint">185 / 2,200</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex gap-0.5 rounded-[10px] bg-chip p-[3px] text-[13px]">
                <span className="inline-flex h-[30px] items-center rounded-lg px-3 font-medium text-subtle">Publish now</span>
                <span className="inline-flex h-[30px] items-center rounded-lg bg-card px-3 font-semibold text-ink shadow-[0_1px_2px_rgba(16,18,27,0.1)]">Schedule</span>
              </span>
              <span className="inline-flex h-9 items-center gap-2 rounded-[10px] border border-edge bg-card px-3 text-[13px] font-medium text-ink">
                <Icon name="calendar" size={15} className="text-faint" />
                Fri, Dec 4
              </span>
              <span className="inline-flex h-9 items-center gap-2 rounded-[10px] border border-edge bg-card px-3 text-[13px] font-medium text-ink">
                <Icon name="clock" size={15} className="text-faint" />
                9:00 AM
              </span>
            </div>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 border-t border-hair pt-4">
              <span className="inline-flex h-10 items-center rounded-[10px] border border-edge bg-card px-4 text-[13.5px] font-semibold text-ink">Save draft</span>
              <span className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-brand px-4 text-[13.5px] font-semibold text-white">
                <Icon name="clock" size={16} />
                Schedule 2 posts
              </span>
            </div>
          </div>

          {/* Preview */}
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3.5 border-l border-hair bg-surface px-[22px] pt-[22px] pb-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-ink">Preview</span>
              <span className="inline-flex gap-0.5 rounded-[9px] bg-chip p-[3px] text-xs">
                <span className="inline-flex h-[26px] items-center rounded-[7px] bg-card px-2.5 font-semibold text-ink shadow-[0_1px_2px_rgba(16,18,27,0.1)]">Instagram</span>
                <span className="inline-flex h-[26px] items-center rounded-[7px] px-2.5 font-medium text-subtle">Facebook</span>
              </span>
            </div>
            <div className="overflow-hidden rounded-[14px] border border-line bg-card">
              <div className="flex items-center gap-2.5 px-3 py-2.5">
                <span className="inline-flex size-[30px] shrink-0 items-center justify-center rounded-full bg-[#2F3B33] text-[10.5px] leading-none font-bold text-[#F4EEE3]">HC</span>
                <span className="flex min-w-0 flex-col leading-[1.3]">
                  <span className="text-[12.5px] font-semibold text-ink">harborcoffee</span>
                  <span className="text-[11px] text-faint">Scheduled for Fri, 9:00 AM</span>
                </span>
              </div>
              <div className="flex h-[232px] items-center justify-center bg-[#D8C3A5]">
                <CoffeeCup size="lg" />
              </div>
              <div className="flex items-center gap-3.5 px-3 pt-2.5 pb-1 text-ink">
                <Icon name="heart" size={19} />
                <Icon name="bubble" size={19} />
                <Icon name="send" size={19} />
              </div>
              <p className="px-3 pt-1 pb-3 text-[12.5px] leading-normal text-body">
                <span className="font-semibold">harborcoffee</span> Winter Reserve is back. Small-batch, slow-roasted and only around until the beans run out…{" "}
                <span className="text-faint">more</span>
              </p>
            </div>
            <div className="flex flex-col gap-2 text-[12.5px] text-subtle">
              {["Facebook version ready", "Instagram version ready"].map((text) => (
                <span key={text} className="inline-flex items-center gap-2">
                  <Icon name="checkCircle" size={15} className="text-success" />
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Mockup>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-hero">
      <div className="container-page pt-[clamp(48px,6vw,80px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <div className="flex min-w-0 flex-[1_1_560px] flex-col items-start gap-7">
            <p className="inline-flex min-h-8 items-center gap-2.5 rounded-full border border-brand-line bg-card/80 py-1 pr-3.5 pl-3 text-[13.5px] leading-[1.35] font-medium text-brand-fg shadow-xs">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-brand" />
              Social media management for teams and agencies
            </p>
            <h1 id="hero-title" className="font-display text-[clamp(48px,6.4vw,88px)] leading-none font-semibold tracking-[-0.04em] text-ink">
              <span className="block">All your socials.</span>
              <span className="block pb-[0.08em] text-gradient-brand">One workspace.</span>
            </h1>
          </div>
          <div className="flex max-w-[420px] flex-[1_1_340px] flex-col gap-6 pb-2">
            <p className="text-lg leading-[1.6] text-pretty text-subtle">
              Publish, schedule, reply and collaborate across Facebook, Instagram, LinkedIn, TikTok, X and Threads, from one shared workspace instead of a separate app for each.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="xl">
                <Link href={routes.signup}>
                  Start free
                  <Icon name="arrowRight" size={16} strokeWidth={2} />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <Link href="#publishing">See how it works</Link>
              </Button>
            </div>
            <p className="text-[13.5px] text-faint">Free plan available. Upgrade as your team grows.</p>
          </div>
        </div>
        <ComposerMockup />
      </div>
    </section>
  );
}
