import type { ReactNode } from "react";
import Icon, { type IconName } from "@/components/Icon";
import CreatePostButton from "./CreatePostButton";

/**
 * Honest empty state for a Publishing tab whose data doesn't exist yet (no posts API / no connected accounts).
 * Says what will appear here and offers the one useful next step: the composer.
 */
export default function TabEmptyState({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line-strong bg-card px-6 py-20 text-center">
      <span aria-hidden="true" className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-fg">
        <Icon name={icon} size={22} />
      </span>
      <h2 className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">{title}</h2>
      <p className="max-w-md text-[14px] leading-relaxed text-subtle">{children}</p>
      <div className="mt-2">
        <CreatePostButton />
      </div>
    </section>
  );
}
