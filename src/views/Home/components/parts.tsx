import type { ReactNode } from "react";
import Icon from "@/components/Icon";
import PlatformCode from "@/components/PlatformCode";
import { cn } from "@/utils/common";

/** Shared building blocks for the landing page sections and product mockups. */

export { PlatformCode };

export const h2Class =
  "font-display text-[clamp(32px,3.4vw,44px)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-ink";

export const leadClass = "text-[17px] leading-[1.6] text-pretty text-subtle";

/** Small label above a section heading, with the brand dot. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 self-start rounded-full bg-brand-soft py-1 pr-3 pl-2.5 text-[13.5px] leading-normal font-semibold text-brand-fg ring-1 ring-brand-tint ring-inset",
        className,
      )}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
      {children}
    </p>
  );
}

/** Eyebrow + h2 on the left, lead paragraph on the right (stacks on small screens). */
export function SplitIntro({ id, eyebrow, title, lead }: { id: string; eyebrow: string; title: ReactNode; lead: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
      <div className="flex max-w-[660px] flex-[1_1_520px] flex-col gap-5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className={h2Class}>
          {title}
        </h2>
      </div>
      <p className={cn(leadClass, "max-w-[460px] flex-[1_1_360px]")}>{lead}</p>
    </div>
  );
}

/** Centered eyebrow + h2 (+ optional lead). */
export function CenteredIntro({ id, eyebrow, title, lead }: { id: string; eyebrow: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <Eyebrow className="self-center">{eyebrow}</Eyebrow>
      <h2 id={id} className={cn(h2Class, "max-w-[720px]")}>
        {title}
      </h2>
      {lead && <p className={cn(leadClass, "max-w-[600px] text-balance")}>{lead}</p>}
    </div>
  );
}

/** Soft colour pairs for section icons, so cards are not all grey. Cycle with `ICON_TONES[i % ICON_TONES.length]`. */
export const ICON_TONES = [
  "bg-brand-soft text-brand-fg",
  "bg-[#F3E8FF] text-[#7E22CE] dark:bg-[#7E22CE]/35 dark:text-[#F3E8FF]",
  "bg-[#E0F2FE] text-[#0369A1] dark:bg-[#0369A1]/35 dark:text-[#E0F2FE]",
  "bg-[#DCFCE7] text-[#15803D] dark:bg-[#15803D]/35 dark:text-[#DCFCE7]",
  "bg-[#FEF3C7] text-[#B45309] dark:bg-[#B45309]/35 dark:text-[#FEF3C7]",
];

const AVATAR_TONES = [
  "bg-[#F6DFD0] text-[#7A3A17] dark:bg-[#7A3A17]/35 dark:text-[#F6DFD0]",
  "bg-[#DCE6F7] text-[#1E3A6E] dark:bg-[#1E3A6E]/35 dark:text-[#DCE6F7]",
  "bg-[#E6DDF6] text-[#4B2A82] dark:bg-[#4B2A82]/35 dark:text-[#E6DDF6]",
  "bg-[#DDEFE4] text-[#1F5135] dark:bg-[#1F5135]/35 dark:text-[#DDEFE4]",
  "bg-[#F5E9C9] text-[#6B4D0B] dark:bg-[#6B4D0B]/35 dark:text-[#F5E9C9]",
  "bg-[#DCE7E1] text-[#23402F] dark:bg-[#23402F]/35 dark:text-[#DCE7E1]",
  "bg-[#E3E5EA] text-[#2C3140] dark:bg-[#2C3140]/35 dark:text-[#E3E5EA]",
];

/** Initials avatar. `tone` picks a soft colour pair. */
export function Avatar({ initials, tone = 0, className }: { initials: string; tone?: number; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full leading-none font-semibold",
        AVATAR_TONES[tone % AVATAR_TONES.length],
        className,
      )}
    >
      {initials}
    </span>
  );
}

/** Round tick bullet used in feature lists. */
export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[15px] leading-normal text-body">
      <span aria-hidden="true" className="inline-flex size-[22px] shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-fg">
        <Icon name="check" size={13} strokeWidth={2.6} />
      </span>
      {children}
    </li>
  );
}

/**
 * Product illustration. It is a picture of the UI, not working UI: one accessible label for the whole thing,
 * and nothing inside is focusable (role="img" makes the children presentational).
 */
export function Mockup({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <figure
      role="img"
      aria-label={label}
      className={cn("m-0 overflow-hidden rounded-[18px] border border-edge bg-card shadow-mock select-none", className)}
    >
      {children}
    </figure>
  );
}

/** Segmented control (static, for mockups). */
export function Segmented({ items, active, className }: { items: string[]; active: string; className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5 rounded-[9px] bg-chip p-[3px]", className)}>
      {items.map((item) => (
        <span
          key={item}
          className={cn(
            "inline-flex h-[26px] items-center rounded-[7px] px-2.5 text-xs",
            item === active ? "bg-card font-semibold text-ink shadow-[0_1px_2px_rgba(16,18,27,0.1)]" : "font-medium text-subtle",
          )}
        >
          {item}
        </span>
      ))}
    </span>
  );
}
