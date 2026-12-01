import Link from "next/link";
import { routes } from "@/config/site";
import Icon from "@/components/Icon";
import { LogoMark } from "@/components/Logo";
import { Button } from "@/components/ui/button";

export default function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-brand-gradient text-white">
      <div className="container-page flex flex-col items-center gap-6 pt-[clamp(80px,8vw,112px)] pb-[clamp(72px,7vw,104px)] text-center">
        <LogoMark size={64} tone="brand" />
        <h2 id="cta-title" className="font-display text-[clamp(36px,4.6vw,64px)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
          All your socials. One workspace.
        </h2>
        <p className="max-w-[520px] text-lg leading-[1.6] text-balance text-white/85">
          Connect your accounts, plan the week ahead and give your whole team one place to work.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button asChild size="xl" variant="inverse" className="focus-visible:outline-white">
            <Link href={routes.signup}>
              Start free
              <Icon name="arrowRight" size={16} strokeWidth={2} />
            </Link>
          </Button>
          <Button asChild size="xl" variant="inverse-outline" className="focus-visible:outline-white">
            <Link href="#publishing">See how it works</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
