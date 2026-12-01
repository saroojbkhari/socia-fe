import Icon from "@/components/Icon";
import { calendarWeeks, publishingPoints, type CalendarPost } from "@/constants/home";
import { cn } from "@/utils/common";
import { CheckItem, Eyebrow, Mockup, Segmented, h2Class, leadClass } from "./parts";

const STATUS_STYLE: Record<CalendarPost["status"], { card: string; label: string }> = {
  scheduled: { card: "bg-brand-soft", label: "text-brand-fg" },
  published: { card: "bg-success-soft", label: "text-success" },
  review: { card: "bg-warning-soft", label: "text-warning" },
  failed: { card: "bg-danger-soft", label: "text-danger" },
  draft: { card: "bg-chip", label: "text-subtle" },
};

const LEGEND: { label: string; swatch: string }[] = [
  { label: "Scheduled", swatch: "bg-brand-soft ring-brand-line" },
  { label: "Published", swatch: "bg-success-soft ring-success-line" },
  { label: "In review", swatch: "bg-warning-soft ring-warning-line" },
  { label: "Failed", swatch: "bg-danger-soft ring-danger-line" },
  { label: "Draft", swatch: "bg-chip ring-line-strong" },
];

function PostCard({ post }: { post: CalendarPost }) {
  const style = STATUS_STYLE[post.status];
  const ghost = post.variant === "ghost";
  const dragging = post.variant === "dragging";
  return (
    <span
      className={cn(
        "flex min-w-0 flex-col gap-px rounded-md",
        ghost || dragging ? "border bg-card px-[5px] py-[3px]" : cn("px-1.5 py-1", style.card),
        ghost && "border-dashed border-brand-line",
        dragging && "translate-x-[-6px] translate-y-[-2px] -rotate-3 border-brand-line shadow-[0_12px_24px_-8px_rgba(16,18,27,0.35)]",
      )}
    >
      <span className={cn("flex items-center gap-1 overflow-hidden text-[10px] leading-3 font-semibold whitespace-nowrap", ghost ? "text-faint" : style.label)}>
        <span className="font-mono text-[9px]">{post.platforms}</span>
        {post.label}
      </span>
      <span className={cn("truncate text-[11px] leading-[14px] font-medium", ghost ? "text-faint" : "text-body")}>{post.title}</span>
    </span>
  );
}

function CalendarMockup() {
  return (
    <Mockup label="Content calendar in month view" className="min-w-0 flex-[1_1_600px] shadow-[0_1px_2px_rgba(16,18,27,0.04),0_32px_64px_-36px_rgba(16,18,27,0.22)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hair px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="font-display text-base font-semibold tracking-[-0.01em] text-ink">December 2026</span>
          <span className="flex gap-0.5 text-subtle">
            <span className="inline-flex size-8 items-center justify-center">
              <Icon name="chevronLeft" size={16} />
            </span>
            <span className="inline-flex size-8 items-center justify-center">
              <Icon name="chevronRight" size={16} />
            </span>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Segmented items={["Month", "Week", "Day"]} active="Month" />
          {["All platforms", "All statuses"].map((label) => (
            <span key={label} className="hidden h-8 items-center gap-1.5 rounded-[9px] border border-edge bg-card px-2.5 text-[12.5px] font-medium text-subtle sm:inline-flex">
              {label}
              <Icon name="chevron" size={13} className="text-faint" />
            </span>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-7 border-b border-hair bg-surface-2 text-[11px] font-semibold tracking-[0.06em] text-faint uppercase">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <span key={d} className="px-2.5 py-2">
                {d}
              </span>
            ))}
          </div>
          <div className="grid auto-rows-[88px] grid-cols-7">
            {calendarWeeks.flatMap((week, w) =>
              week.map((day, d) => (
                <div
                  key={`${w}-${d}`}
                  className={cn(
                    "flex min-w-0 flex-col gap-1 p-1.5",
                    d < 6 && "border-r border-hair",
                    w < calendarWeeks.length - 1 && "border-b border-hair",
                    day.outside && "bg-surface-2",
                    day.dropTarget && "bg-brand-soft shadow-[inset_0_0_0_1.5px_var(--color-brand-line)]",
                  )}
                >
                  {day.today ? (
                    <span className="inline-flex size-[22px] items-center justify-center self-start rounded-full bg-brand text-xs leading-none font-semibold text-white">{day.date}</span>
                  ) : (
                    <span className={cn("pl-1 text-xs leading-[22px] font-medium", day.outside ? "text-faint" : "text-subtle")}>{day.date}</span>
                  )}
                  {day.post && <PostCard post={day.post} />}
                </div>
              )),
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2 border-t border-hair px-4 py-3 text-xs text-subtle">
        {LEGEND.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <span className={cn("size-2.5 rounded-[3px] ring-1 ring-inset", item.swatch)} />
            {item.label}
          </span>
        ))}
        <span className="ml-auto hidden text-faint sm:inline">Drag a post to reschedule</span>
      </div>
    </Mockup>
  );
}

export default function Publishing() {
  return (
    <section id="publishing" aria-labelledby="publishing-title" className="scroll-mt-4 bg-background">
      <div className="container-page flex flex-wrap items-center gap-x-16 gap-y-14 pt-[clamp(72px,7vw,96px)] pb-[clamp(72px,7vw,88px)]">
        <div className="flex min-w-0 flex-[0_1_400px] flex-col gap-5">
          <Eyebrow>Publishing and calendar</Eyebrow>
          <h2 id="publishing-title" className={h2Class}>
            Write it once. Make it right for every network.
          </h2>
          <p className={leadClass}>
            Choose your accounts, tailor the caption and media for each platform, and preview every version before it goes out. Publish right away, or schedule ahead and manage everything on one shared calendar.
          </p>
          <ul className="flex flex-col gap-3 pt-2">
            {publishingPoints.map((point) => (
              <CheckItem key={point}>{point}</CheckItem>
            ))}
          </ul>
        </div>
        <CalendarMockup />
      </div>
    </section>
  );
}
