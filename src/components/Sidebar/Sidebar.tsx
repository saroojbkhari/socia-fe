"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { routes } from "@/config/site";
import { cn } from "@/utils/common";
import AccountMenu from "@/components/AccountMenu";
import Icon, { type IconName } from "@/components/Icon";
import Logo, { LogoMark } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  /** false until the screen exists: shown dimmed with "Soon" and not linked, so nobody lands on a 404. */
  ready: boolean;
};

/**
 * Rail links, in groups (a thin divider between groups). Labels stay one or two short words: the rail is 88px wide.
 * Flip `ready` (and add the route to proxy.ts) as each screen ships. The logo links to the app home (Create post).
 */
const NAV: NavItem[][] = [
  [
    { href: routes.createPost, label: "Create post", icon: "pen", ready: true },
    { href: routes.scheduledPosts, label: "Scheduled", icon: "clock", ready: true },
    { href: routes.drafts, label: "Drafts", icon: "note", ready: true },
    { href: routes.analytics, label: "Analytics", icon: "chart", ready: true },
  ],
  [{ href: routes.inbox, label: "Inbox", icon: "inbox", ready: false }],
];

/** Exact match: Create post is /publishing and the other publishing pages live under it. */
const isActive = (href: string, pathname: string) => pathname === href;

/** Rail item: icon with a small label underneath. The active page is a brand-coloured pill. */
function RailItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = item.ready && isActive(item.href, pathname);
  const base =
    "relative flex w-[68px] flex-col items-center gap-1.5 rounded-xl px-0.5 py-2.5 text-center text-[11px] leading-none font-medium whitespace-nowrap";
  const content = (
    <>
      <Icon name={item.icon} size={20} />
      {item.label}
    </>
  );

  if (!item.ready)
    return (
      <span aria-disabled="true" title={`${item.label}: coming soon`} className={cn(base, "cursor-default text-faint/70")}>
        {content}
        <span className="absolute top-0.5 right-0.5 rounded-full bg-chip px-1 py-px text-[8px] font-semibold tracking-wide text-faint uppercase">
          Soon
        </span>
      </span>
    );

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        base,
        "transition-colors",
        active ? "bg-brand text-white shadow-[0_8px_20px_-8px_rgb(80_72_229/0.65)]" : "text-subtle hover:bg-chip hover:text-ink",
      )}
    >
      {content}
    </Link>
  );
}

/** App navigation: a slim floating icon rail on desktop; a top bar with a menu on smaller screens. */
export default function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop rail */}
      <aside className="sticky top-3 z-30 m-3 mr-0 hidden h-[calc(100dvh-1.5rem)] w-[88px] shrink-0 flex-col items-center rounded-2xl border border-edge bg-card py-4 shadow-xs lg:flex">
        <Link href={routes.app} aria-label="Socia home" className="mb-6 rounded-xl p-1 text-ink">
          <LogoMark size={36} />
        </Link>
        <nav aria-label="App" className="flex flex-1 flex-col items-center gap-3 overflow-y-auto">
          {NAV.map((group, i) => (
            <ul key={i} className={cn("flex flex-col items-center gap-1.5", i > 0 && "border-t border-hair pt-3")}>
              {group.map((item) => (
                <li key={item.label}>
                  <RailItem item={item} pathname={pathname} />
                </li>
              ))}
            </ul>
          ))}
        </nav>
        <div className="flex flex-col items-center gap-2 border-t border-hair pt-3">
          <ThemeToggle className="size-10 border-0 bg-transparent" />
          <AccountMenu compact placement="right" />
        </div>
      </aside>

      {/* Mobile / tablet top bar */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line bg-card px-4 lg:hidden">
        <Logo href={routes.app} size={28} className="text-[21px]" />
        <div className="flex items-center gap-2">
          <ThemeToggle className="size-10" />
          <AccountMenu compact />
          <details className="group">
            <summary
              aria-label="Toggle navigation"
              className="flex size-11 cursor-pointer list-none items-center justify-center rounded-[11px] border border-line bg-card text-ink [&::-webkit-details-marker]:hidden"
            >
              <Icon name="menu" size={20} className="group-open:hidden" />
              <Icon name="x" size={20} className="hidden group-open:block" />
            </summary>
            <nav
              aria-label="App"
              onClick={(e) => (e.currentTarget.parentElement as HTMLDetailsElement).removeAttribute("open")}
              className="absolute inset-x-3 top-full z-30 mt-2 flex flex-wrap gap-2 rounded-2xl border border-edge bg-card p-2 shadow-pop"
            >
              {NAV.flat().map((item) => (
                <RailItem key={item.label} item={item} pathname={pathname} />
              ))}
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
