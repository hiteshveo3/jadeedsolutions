import { Wordmark } from "@/components/Wordmark";
import Link from "next/link";
import { Call } from "@/components/glyphs";
import { siteConfig } from "@/lib/site";
import { PrimaryButton } from "./bits";

/* Go Independent's own header: the site navigation (which leads to the 10% offers) is
   switched off on this route, so the only actions are the logo, a call and the application. */
export function GiHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#dfe7d6]/70 bg-[#f1f8ea]/90 backdrop-blur-md">
      <div className="gi-container flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4">
          <Wordmark size={20} />
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${siteConfig.phoneHref}`}
            aria-label={`Call Jadeed Solutions on ${siteConfig.phone}`}
            className="grid h-11 w-11 place-items-center rounded-full bg-[#ffffff] ring-1 ring-[#e5e9e1] transition-colors hover:bg-[#f6f6f4]"
          >
            <Call size={20} variant="Linear" color="#111827" />
          </a>
          <span className="hidden sm:block">
            <PrimaryButton href="#apply">See if you qualify</PrimaryButton>
          </span>
        </div>
      </div>
    </header>
  );
}
