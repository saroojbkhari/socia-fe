import { PLATFORMS } from "@/constants/platforms";
import { PlatformCode } from "./parts";

/** Supported networks, right under the hero. */
export default function Channels() {
  return (
    <section aria-labelledby="channels-title" className="bg-background">
      <div className="container-page flex flex-col items-center gap-5 pt-16 pb-4 text-center">
        <h2 id="channels-title" className="text-[15px] leading-normal font-medium text-subtle">
          Stop switching between apps. Connect the channels your audience already uses.
        </h2>
        <ul className="flex flex-wrap justify-center gap-2.5">
          {PLATFORMS.map((platform) => (
            <li
              key={platform.id}
              className="inline-flex h-11 items-center gap-2.5 rounded-full border border-line bg-card pr-4 pl-2 text-[15px] font-medium text-ink shadow-xs"
            >
              <PlatformCode code={platform.code} size="md" />
              {platform.name}
            </li>
          ))}
        </ul>
        <p className="max-w-[640px] text-[13.5px] leading-[1.55] text-balance text-faint">
          Connected through each network&apos;s official API and OAuth sign-in. Available features vary by platform and account type.
        </p>
      </div>
    </section>
  );
}
