import Icon from "@/components/Icon";
import { accountRows, securityPoints, type MockAccountRow } from "@/constants/home";
import { cn } from "@/utils/common";
import { Eyebrow, ICON_TONES, Mockup, PlatformCode, h2Class, leadClass } from "./parts";

function StatusPill({ status }: { status: MockAccountRow["status"] }) {
  if (status === "none")
    return <span className="inline-flex h-[30px] items-center rounded-lg border border-edge bg-card px-3 text-xs font-semibold text-ink">Connect</span>;
  const connected = status === "connected";
  return (
    <>
      <span
        className={cn(
          "inline-flex h-[26px] items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold",
          connected ? "bg-success-soft text-success" : "bg-warning-soft text-warning",
        )}
      >
        <span className={cn("size-1.5 rounded-full", connected ? "bg-success-dot" : "bg-warning-dot")} />
        {connected ? "Connected" : "Access expired"}
      </span>
      {!connected && (
        <span className="inline-flex h-[30px] items-center gap-1.5 rounded-lg border border-edge bg-card px-2.5 text-xs font-semibold text-ink">
          <Icon name="refresh" size={13} strokeWidth={1.9} />
          Reconnect
        </span>
      )}
    </>
  );
}

function AccountsMockup() {
  return (
    <Mockup label="Social accounts with connection status" className="min-w-0 flex-[1_1_520px] shadow-[0_1px_2px_rgba(16,18,27,0.04),0_32px_64px_-36px_rgba(16,18,27,0.22)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hair px-5 py-4">
        <span className="flex flex-col gap-0.5">
          <span className="font-display text-base font-semibold tracking-[-0.01em] text-ink">Social accounts</span>
          <span className="text-[12.5px] text-faint">4 connected · 1 needs attention</span>
        </span>
        <span className="inline-flex h-[34px] items-center gap-1.5 rounded-[9px] bg-brand px-3 text-[13px] font-semibold text-white">
          <Icon name="plus" size={15} strokeWidth={2} />
          Connect account
        </span>
      </div>
      <ul>
        {accountRows.map((row, i) => (
          <li key={`${row.code}-${row.name}`} className={cn("flex flex-wrap items-center gap-x-3.5 gap-y-2.5 px-5 py-3.5", i < accountRows.length - 1 && "border-b border-chip")}>
            <PlatformCode
              code={row.code}
              size="lg"
              className={row.status === "none" ? "bg-card text-faint ring-1 ring-line-strong ring-inset" : "text-ink"}
            />
            <span className="flex min-w-0 flex-[1_1_150px] flex-col gap-px">
              <span className="text-[13.5px] font-semibold text-ink">{row.name}</span>
              <span className="text-xs text-faint">{row.type}</span>
            </span>
            {row.capabilities.length > 0 && (
              <span className="hidden gap-1 sm:flex">
                {row.capabilities.map((cap) => (
                  <span key={cap} className="inline-flex h-[22px] items-center rounded-md bg-chip px-[7px] text-[11px] font-medium text-subtle">
                    {cap}
                  </span>
                ))}
              </span>
            )}
            <StatusPill status={row.status} />
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-2 border-t border-hair bg-surface-2 px-5 py-3 text-[12.5px] text-faint">
        <Icon name="lock" size={14} className="shrink-0" />
        Access tokens stay on Socia&apos;s servers and are never sent to the browser.
      </div>
    </Mockup>
  );
}

export default function Security() {
  return (
    <section id="security" aria-labelledby="security-title" className="scroll-mt-4 border-y border-brand-tint/70 bg-wash">
      <div className="container-page flex flex-wrap items-center gap-x-16 gap-y-14 py-[clamp(72px,7vw,88px)]">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
          <Eyebrow>Accounts and security</Eyebrow>
          <h2 id="security-title" className={h2Class}>
            Connected the official way.
          </h2>
          <p className={leadClass}>
            Socia links to every network through its official API and OAuth sign-in. Connect the accounts you need, see what each one can do, and disconnect any time.
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-8 gap-y-7 pt-3">
            {securityPoints.map((point, i) => (
              <div key={point.title} className="flex flex-col gap-2.5">
                <span aria-hidden="true" className={cn("inline-flex size-[34px] items-center justify-center rounded-[10px]", ICON_TONES[i % ICON_TONES.length])}>
                  <Icon name={point.icon} size={17} />
                </span>
                <h3 className="text-base leading-[1.35] font-semibold text-ink">{point.title}</h3>
                <p className="text-[14.5px] leading-[1.55] text-subtle">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
        <AccountsMockup />
      </div>
    </section>
  );
}
