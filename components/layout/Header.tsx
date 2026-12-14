import Image from "next/image";
import { LocalizedLink } from "@/i18n/routing";

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { SmartLink } from "@/components/ui/SmartLink";
import { useContent } from "@/content";

export function Header() {
  const content = useContent();
  const { nav, site, ui } = content.site;
  return (
    <header className="border-b-2 border-ink bg-white">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-yellow focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
      >
        {ui.skipToContent}
      </a>
      <nav
        aria-label={ui.mainNav}
        className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8"
      >
        <LocalizedLink href="/" className="flex items-center">
          <Image
            src={site.logo.src}
            alt={site.logo.alt}
            width={site.logo.width}
            height={site.logo.height}
            priority
            className="block h-9 w-auto sm:h-11"
          />
        </LocalizedLink>
        <ul className="m-0 flex list-none flex-wrap items-center gap-x-5 gap-y-3 p-0 text-[15px] font-medium sm:gap-x-7">
          {nav.links.map((link) => (
            <li key={link.label}>
              <SmartLink
                href={link.href}
                className="text-ink no-underline hover:text-purple"
              >
                {link.label}
              </SmartLink>
            </li>
          ))}
          <li>
            <SmartLink
              href={nav.cta.href}
              className="inline-block rounded-lg bg-purple px-5 py-3 font-bold text-cream no-underline hover:bg-ink"
            >
              {nav.cta.label}
            </SmartLink>
          </li>
          <li>
            <LanguageSwitcher label={ui.languageNav} />
          </li>
        </ul>
      </nav>
    </header>
  );
}
