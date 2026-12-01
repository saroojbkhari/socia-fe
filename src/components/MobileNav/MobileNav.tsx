"use client";

import Link from "next/link";
import { useRef } from "react";
import { navLinks, routes } from "@/config/site";
import { Button } from "@/components/ui/button";
import Icon from "@/components/Icon";
import { GUEST_ONLY, MEMBER_ONLY } from "@/constants/storage";
import { cn } from "@/utils/common";

/** Mobile menu built on <details> so it works before hydration; closes after a link is tapped. */
export default function MobileNav() {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => ref.current?.removeAttribute("open");

  return (
    <details ref={ref} className="group lg:hidden">
      <summary
        aria-label="Toggle menu"
        className="flex size-11 cursor-pointer list-none items-center justify-center rounded-[11px] border border-white/30 bg-white/10 text-white hover:bg-white/15 focus-visible:outline-white [&::-webkit-details-marker]:hidden"
      >
        <Icon name="menu" size={20} className="group-open:hidden" />
        <Icon name="x" size={20} className="hidden group-open:block" />
      </summary>
      <nav
        aria-label="Mobile"
        onClick={close}
        className="absolute inset-x-4 top-full z-20 mt-2 flex flex-col gap-1 rounded-2xl border border-edge bg-card p-3 shadow-pop"
      >
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className="rounded-[10px] px-4 py-3 font-medium text-ink hover:bg-surface">
            {link.label}
          </Link>
        ))}
        {/* Both sets are rendered; CSS shows one before the first paint (see GUEST_ONLY in constants/storage.ts). */}
        <Button asChild variant="outline" className={cn("mt-2", GUEST_ONLY)}>
          <Link href={routes.login}>Log in</Link>
        </Button>
        <Button asChild className={cn("mt-1", GUEST_ONLY)}>
          <Link href={routes.signup}>Start free</Link>
        </Button>
        <Button asChild className={cn("mt-2", MEMBER_ONLY)}>
          <Link href={routes.app} prefetch={false}>
            Open app
          </Link>
        </Button>
      </nav>
    </details>
  );
}
