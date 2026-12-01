import Link from "next/link";
import { plans } from "@/constants/home";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/common";
import { CenteredIntro } from "./parts";

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-4 border-t border-brand-tint/70 bg-wash">
      <div className="container-page flex flex-col gap-10 py-[clamp(72px,7vw,88px)]">
        <CenteredIntro
          id="pricing-title"
          eyebrow="Pricing"
          title="Start free. Grow into it."
          lead="Plans scale with connected accounts, scheduled posts, team members, workspaces, inbox access, AI usage and analytics history."
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "flex flex-col gap-3.5 rounded-[18px] border p-6",
                plan.featured
                  ? "border-transparent bg-brand-gradient text-white shadow-[0_24px_48px_-24px_rgba(64,56,208,0.6)]"
                  : "border-edge bg-card",
              )}
            >
              <h3 className={cn("text-[15px] font-semibold", plan.featured ? "text-white" : "text-ink")}>{plan.name}</h3>
              <p className="flex flex-wrap items-baseline gap-1.5">
                <span className={cn("font-display text-[28px] leading-[1.1] font-semibold tracking-[-0.03em]", plan.featured ? "text-white" : "text-ink")}>
                  {plan.price}
                </span>
                {plan.period && <span className={cn("text-[13px]", plan.featured ? "text-white/75" : "text-faint")}>{plan.period}</span>}
              </p>
              <p className={cn("text-sm leading-[1.55]", plan.featured ? "text-white/85" : "text-subtle")}>{plan.summary}</p>
              <Button asChild variant={plan.featured ? "inverse" : "outline"} className="mt-auto w-full text-sm">
                <Link href={plan.cta.href}>{plan.cta.label}</Link>
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
