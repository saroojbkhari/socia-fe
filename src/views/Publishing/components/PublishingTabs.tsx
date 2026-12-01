"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { routes } from "@/config/site";
import Icon, { type IconName } from "@/components/Icon";
import { cn } from "@/utils/common";

const TABS: { href: string; label: string; icon: IconName }[] = [
  { href: routes.createPost, label: "Create post", icon: "pen" },
  { href: routes.scheduledPosts, label: "Scheduled posts", icon: "clock" },
  { href: routes.drafts, label: "Drafts", icon: "note" },
  { href: routes.analytics, label: "Analytics", icon: "chart" },
];

/**
 * Publishing's sub-pages, shown as tabs. Each tab is its own route under /publishing (shared layout), so
 * switching stays inside the Publishing page while links, refresh and the back button still work.
 */
export default function PublishingTabs() {
  const pathname = usePathname();
  return (
    <nav aria-label="Publishing" className="-mx-1 overflow-x-auto border-b border-line px-1">
      <ul className="flex gap-1">
        {TABS.map((tab) => {
          const active = pathname === tab.href;
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex h-11 items-center gap-2 rounded-t-lg px-3 text-[14px] whitespace-nowrap transition-colors",
                  "after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-full",
                  active ? "font-semibold text-ink after:bg-brand" : "font-medium text-subtle hover:text-ink after:bg-transparent hover:after:bg-line-strong",
                )}
              >
                <Icon name={tab.icon} size={16} className={active ? "text-brand-fg" : undefined} />
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
