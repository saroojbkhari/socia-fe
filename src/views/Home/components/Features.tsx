import type { ReactNode } from "react";
import Icon, { type IconName } from "@/components/Icon";
import { teamRoles } from "@/constants/home";
import { cn } from "@/utils/common";
import { Avatar, ICON_TONES, PlatformCode, SplitIntro } from "./parts";

/** Engagement bars for the analytics card (% of chart height, last 30 days). */
const BARS = [34, 41, 38, 46, 52, 44, 36, 40, 48, 45, 55, 61, 50, 42, 47, 56, 53, 62, 68, 58, 49, 55, 64, 60, 71, 78, 66, 58, 70, 86];

const pill = "inline-flex h-7 items-center rounded-full border border-edge bg-card px-[11px] text-xs font-medium text-subtle";
const smallBtn = "inline-flex h-[30px] items-center rounded-lg px-2.5 text-xs font-semibold";

function FeatureCard({
  icon,
  tone,
  title,
  description,
  children,
}: {
  icon: IconName;
  tone: number;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <article className="flex flex-col gap-[22px] rounded-[20px] border border-line bg-card p-6 transition-[border-color,box-shadow] hover:border-brand-line hover:shadow-[0_20px_40px_-28px_rgba(64,56,208,0.45)] sm:p-7">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className={cn("inline-flex size-[34px] items-center justify-center rounded-[10px]", ICON_TONES[tone % ICON_TONES.length])}>
            <Icon name={icon} size={17} />
          </span>
          <h3 className="font-display text-xl leading-tight font-semibold tracking-[-0.02em] text-ink">{title}</h3>
        </div>
        <p className="text-[15px] leading-[1.55] text-pretty text-subtle">{description}</p>
      </div>
      {/* Illustration of the feature; not interactive. */}
      <div aria-hidden="true" className="flex flex-1 flex-col gap-2.5 rounded-[14px] border border-hair bg-surface p-4 select-none">
        {children}
      </div>
    </article>
  );
}

function CommentsDemo() {
  return (
    <>
      <span className="flex flex-wrap gap-1.5">
        <span className={pill}>All</span>
        <span className="inline-flex h-7 items-center rounded-full border border-ink bg-ink px-[11px] text-xs font-semibold text-on-ink">Unanswered · 5</span>
        <span className={pill}>Handled</span>
      </span>
      <span className="flex gap-2.5 rounded-xl border border-line bg-card p-3">
        <Avatar initials="TR" tone={3} className="size-7 text-[11px]" />
        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="flex flex-wrap items-center gap-1.5 text-xs text-faint">
            <span className="text-[13px] font-semibold text-ink">Tomás Rivera</span>
            <PlatformCode code="FB" />
            on “Holiday hours” · 12m
          </span>
          <span className="text-[13.5px] leading-[1.45] text-body">Are you open on the 26th? Planning a family visit.</span>
          <span className="flex flex-wrap gap-1">
            {["Reply", "Assign", "Hide"].map((a) => (
              <span key={a} className="inline-flex h-[26px] items-center rounded-md bg-chip px-[9px] text-[11.5px] font-medium text-subtle">
                {a}
              </span>
            ))}
            <span className="inline-flex h-[26px] items-center gap-1 rounded-md bg-success-soft px-[9px] text-[11.5px] font-semibold text-success">
              <Icon name="check" size={12} strokeWidth={2.4} />
              Mark handled
            </span>
          </span>
        </span>
      </span>
      <span className="flex gap-2.5 rounded-xl border border-line bg-card p-3">
        <Avatar initials="LP" tone={2} className="size-7 text-[11px]" />
        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="flex flex-wrap items-center gap-1.5 text-xs text-faint">
            <span className="text-[13px] font-semibold text-ink">Lena Park</span>
            <PlatformCode code="IG" />
            on “Winter Reserve” · 34m
          </span>
          <span className="text-[13.5px] leading-[1.45] text-body">Is this one less acidic than the autumn blend?</span>
        </span>
      </span>
    </>
  );
}

function ApprovalStep({ label, state }: { label: string; state: "done" | "current" | "todo" }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", state === "done" && "text-success", state === "current" && "font-semibold text-warning", state === "todo" && "text-faint")}>
      {state === "done" && (
        <span className="inline-flex size-[18px] items-center justify-center rounded-full bg-success-soft">
          <Icon name="check" size={11} strokeWidth={2.8} />
        </span>
      )}
      {state === "current" && <span className="size-[18px] rounded-full bg-warning-dot shadow-[inset_0_0_0_5px_#FEF0C7]" />}
      {state === "todo" && <span className="size-[18px] rounded-full shadow-[inset_0_0_0_1.5px_var(--color-dash)]" />}
      {label}
    </span>
  );
}

function TeamDemo() {
  const line = <span className="h-px flex-[1_1_8px] bg-line-strong" />;
  return (
    <span className="flex flex-col gap-3.5">
      <span className="flex flex-col gap-3.5 rounded-xl border border-line bg-card p-3.5">
        <span className="flex items-center justify-between gap-2">
          <span className="inline-flex min-w-0 items-center gap-2 text-[13.5px] font-semibold text-ink">
            <PlatformCode code="TT" />
            Roastery tour
          </span>
          <span className="inline-flex h-[22px] items-center rounded-full bg-warning-soft px-2 text-[11.5px] font-semibold text-warning">In review</span>
        </span>
        <span className="flex flex-wrap items-center gap-2 text-[11.5px] font-medium">
          <ApprovalStep label="Draft" state="done" />
          {line}
          <ApprovalStep label="In review" state="current" />
          {line}
          <ApprovalStep label="Approved" state="todo" />
          {line}
          <ApprovalStep label="Scheduled" state="todo" />
        </span>
        <span className="flex flex-wrap items-center justify-between gap-2.5">
          <span className="inline-flex items-center gap-2 text-xs text-faint">
            <Avatar initials="DO" tone={6} className="size-5 text-[8.5px] font-bold" />
            Daniel O. · Editor
          </span>
          <span className="flex gap-1.5">
            <span className={cn(smallBtn, "border border-edge bg-card text-ink")}>Request changes</span>
            <span className={cn(smallBtn, "bg-brand px-3 text-white")}>Approve</span>
          </span>
        </span>
      </span>
      <span className="flex flex-col gap-2">
        <span className="text-[11px] font-semibold tracking-[0.06em] text-faint uppercase">Roles</span>
        <span className="flex flex-wrap gap-1.5">
          {teamRoles.map((role) => (
            <span key={role} className="inline-flex h-[26px] items-center rounded-full border border-edge bg-card px-2.5 text-xs font-medium text-subtle">
              {role}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}

function AiDemo() {
  return (
    <>
      <span className="flex flex-wrap gap-1.5">
        <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-brand-line bg-brand-soft px-[11px] text-xs font-semibold text-brand-fg">
          <Icon name="sparkle" size={12} strokeWidth={2} />
          Repurpose for LinkedIn
        </span>
        {["Shorten", "Hashtags", "Translate"].map((a) => (
          <span key={a} className={pill}>
            {a}
          </span>
        ))}
      </span>
      <span className="flex items-center gap-2 rounded-[10px] border border-line bg-card px-3 py-2.5 text-[12.5px] text-subtle">
        <PlatformCode code="IG" />
        <span className="min-w-0 truncate">Winter Reserve is back. Small-batch, slow-roasted and only around until the beans run out.</span>
      </span>
      <span className="flex flex-col gap-2 rounded-xl border border-brand-line bg-card p-3 shadow-[0_0_0_3px_var(--color-brand-soft)]">
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-brand-fg">
          <PlatformCode code="LI" />
          Suggested for LinkedIn
        </span>
        <span className="text-[13px] leading-normal text-body">
          Our Winter Reserve returns this Friday: a small-batch roast our team looks forward to all year. Here&apos;s a quick look at how we source and roast it.
        </span>
        <span className="flex gap-1.5">
          <span className={cn(smallBtn, "bg-brand px-3 text-white")}>Use this version</span>
          <span className={cn(smallBtn, "border border-edge bg-card text-ink")}>Try again</span>
        </span>
      </span>
    </>
  );
}

function AnalyticsDemo() {
  const kpis = [
    { label: "Engagement", value: "18.4k", delta: "+12%" },
    { label: "Reach", value: "92.1k", delta: "+8%" },
    { label: "New followers", value: "1,240", delta: "+5%" },
  ];
  return (
    <>
      <span className="grid grid-cols-[repeat(auto-fit,minmax(min(110px,100%),1fr))] gap-2">
        {kpis.map((k) => (
          <span key={k.label} className="flex flex-col gap-0.5 rounded-[10px] border border-line bg-card px-3 py-2.5">
            <span className="text-[11.5px] text-faint">{k.label}</span>
            <span className="flex items-baseline gap-1.5">
              <span className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">{k.value}</span>
              <span className="text-[11.5px] font-semibold text-success">{k.delta}</span>
            </span>
          </span>
        ))}
      </span>
      <span className="flex flex-col gap-2 rounded-xl border border-line bg-card px-3 pt-3 pb-2.5">
        <span className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">Engagement, last 30 days</span>
          <span className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-edge bg-card px-2.5 text-xs font-semibold text-ink">
            <Icon name="download" size={14} />
            Report
          </span>
        </span>
        <span className="flex h-[84px] items-end gap-0.5 border-b border-line-strong">
          {BARS.map((h, i) => (
            <span key={i} className="flex-1 rounded-t bg-brand-bar" style={{ height: `${h}%` }} />
          ))}
        </span>
        <span className="flex justify-between text-[11px] text-faint">
          <span>Nov 1</span>
          <span>Nov 15</span>
          <span>Nov 30</span>
        </span>
      </span>
    </>
  );
}

export default function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-4 bg-background">
      <div className="container-page flex flex-col gap-12 py-[clamp(72px,7vw,88px)]">
        <SplitIntro
          id="features-title"
          eyebrow="Engage, collaborate, measure"
          title="Everything else your social team needs."
          lead="Moderate comments, route posts through approval, let AI handle the first draft, and see what's working, without leaving the workspace."
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(460px,100%),1fr))] gap-5">
          <FeatureCard
            icon="comment"
            tone={0}
            title="Comments, handled"
            description="See comments from every connected post in one feed. Reply, hide where the platform allows, assign to a teammate and mark each one handled."
          >
            <CommentsDemo />
          </FeatureCard>
          <FeatureCard icon="team" tone={1} title="Teamwork with guardrails" description="Invite your team, give everyone the right role, and route posts through approval before anything goes live.">
            <TeamDemo />
          </FeatureCard>
          <FeatureCard
            icon="sparkle"
            tone={2}
            title="AI that drafts, you decide"
            description="Draft captions and hashtags, repurpose posts for each network, translate, and get reply suggestions. Optional, and always reviewed by you."
          >
            <AiDemo />
          </FeatureCard>
          <FeatureCard
            icon="chart"
            tone={3}
            title="See what's working"
            description="Track engagement, reach, follower growth and post performance, then download reports. Metrics follow what each platform's API provides."
          >
            <AnalyticsDemo />
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}
