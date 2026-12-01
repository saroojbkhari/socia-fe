import Icon from "@/components/Icon";
import { audiences, testimonial } from "@/constants/home";
import { cn } from "@/utils/common";
import { CenteredIntro, ICON_TONES } from "./parts";

export default function Audiences() {
  return (
    <section id="teams" aria-labelledby="teams-title" className="scroll-mt-4 bg-background">
      <div className="container-page flex flex-col gap-10 py-[clamp(72px,7vw,88px)]">
        <CenteredIntro id="teams-title" eyebrow="Who it's for" title="Built for the people behind the posts." />
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
          {audiences.map((a, i) => (
            <li
              key={a.title}
              className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-[22px] transition-[border-color,box-shadow] hover:border-brand-line hover:shadow-[0_16px_32px_-24px_rgba(64,56,208,0.45)]"
            >
              <span aria-hidden="true" className={cn("inline-flex size-9 items-center justify-center rounded-[10px]", ICON_TONES[i % ICON_TONES.length])}>
                <Icon name={a.icon} size={18} />
              </span>
              <h3 className="text-base leading-[1.35] font-semibold text-ink">{a.title}</h3>
              <p className="text-sm leading-[1.55] text-subtle">{a.description}</p>
            </li>
          ))}
        </ul>
        <figure className="m-0 flex flex-wrap items-center justify-between gap-x-12 gap-y-6 rounded-[20px] border border-dashed border-brand-line bg-wash px-6 py-8 sm:px-9">
          <blockquote className="min-w-0 flex-[1_1_520px] font-display text-[clamp(20px,2vw,24px)] leading-[1.4] font-medium tracking-[-0.015em] text-pretty text-ink">
            “{testimonial.quote}”
          </blockquote>
          <figcaption className="flex items-center gap-3">
            <span aria-hidden="true" className="inline-flex size-11 items-center justify-center rounded-full bg-card text-brand-fg ring-1 ring-brand-line ring-inset">
              <Icon name="user" size={20} />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[14.5px] font-semibold text-ink">{testimonial.name}</span>
              <span className="text-[13px] text-faint">{testimonial.role}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
