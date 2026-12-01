import Link from "next/link";
import { siteConfig } from "@/config/site";
import { footerColumns } from "@/constants/home";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-night-line bg-night text-night-text">
      <div className="container-page flex flex-col gap-12 pt-14 pb-10">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex max-w-[320px] flex-[1_1_260px] flex-col gap-3.5">
            <Logo tone="dark" className="self-start" />
            <p className="text-sm leading-[1.6]">Publishing, scheduling, customer conversations and teamwork for every social channel, in one workspace.</p>
          </div>
          <nav aria-label="Footer" className="grid flex-[2_1_480px] grid-cols-[repeat(auto-fit,minmax(min(140px,100%),1fr))] gap-8">
            {footerColumns.map((col) => (
              <div key={col.title} className="flex flex-col gap-2.5">
                <h2 className="text-[13px] font-semibold text-white">{col.title}</h2>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-night-line pt-6 text-[13px] text-[#8A8F9B]">
          <span>
            © 2026 {siteConfig.name}. All rights reserved.
          </span>
          <span>Built on official platform APIs.</span>
        </div>
      </div>
    </footer>
  );
}
