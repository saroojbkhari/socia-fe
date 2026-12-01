import Link from "next/link";
import { navLinks, routes } from "@/config/site";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import MobileNav from "@/components/MobileNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GUEST_ONLY, MEMBER_ONLY } from "@/constants/storage";
import { cn } from "@/utils/common";

const navItem =
  "inline-flex h-11 items-center rounded-[10px] px-3 text-[14.5px] font-medium text-white/85 transition-colors hover:bg-white/12 hover:text-white focus-visible:outline-white";

/** Sticky brand bar. Focus outlines are white so they stay visible on the indigo background. */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-brand text-white shadow-[0_10px_30px_-14px_rgba(40,32,160,0.55)]">
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Logo tone="brand" className="focus-visible:outline-white" />
        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={navItem}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle onBrand />
          {/* Both sets are rendered; CSS shows one before the first paint (see GUEST_ONLY in constants/storage.ts). */}
          <Link href={routes.login} className={cn(navItem, "hidden sm:inline-flex", GUEST_ONLY)}>
            Log in
          </Link>
          <Button asChild variant="inverse" className={cn("hidden min-[360px]:inline-flex", GUEST_ONLY)}>
            <Link href={routes.signup}>Start free</Link>
          </Button>
          <Button asChild variant="inverse" className={cn("hidden min-[360px]:inline-flex", MEMBER_ONLY)}>
            <Link href={routes.app} prefetch={false}>
              Open app
            </Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
