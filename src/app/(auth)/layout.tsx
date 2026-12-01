import Logo from "@/components/Logo";
import Icon from "@/components/Icon";
import { ThemeToggle } from "@/components/ThemeToggle";

const POINTS = [
  "Create once, then publish or schedule to every network from one composer",
  "Answer Facebook and Instagram messages from one shared inbox",
  "Plan together with roles, approvals and a shared calendar",
];

/** Shared shell for log in, sign up and password reset. Brand panel shows on large screens only. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <aside className="hidden flex-col justify-between bg-night p-12 text-white lg:flex">
        <Logo tone="dark" className="self-start" />
        <div>
          <p className="font-display text-[44px] leading-[1.05] font-semibold tracking-[-0.04em] text-balance">
            All your socials. One workspace<span className="text-[#A9A5F3]">.</span>
          </p>
          <ul className="mt-8 flex flex-col gap-4 text-[17px] leading-normal text-night-muted">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="mt-0.5 inline-flex size-[22px] shrink-0 items-center justify-center rounded-full bg-brand/20 text-[#A9A5F3]">
                  <Icon name="check" size={13} strokeWidth={2.6} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-night-text">Connected through each network&apos;s official API. Built for businesses, teams and agencies.</p>
      </aside>
      <div className="flex flex-col bg-surface px-4 py-6 sm:px-8">
        <div className="flex items-center justify-between gap-4">
          <Logo className="lg:invisible" />
          <ThemeToggle />
        </div>
        <main id="main" className="flex flex-1 items-center justify-center py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
