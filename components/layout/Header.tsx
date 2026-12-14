import Image from "next/image";
import { LocalizedLink } from "@/i18n/routing";

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { SmartLink } from "@/components/ui/SmartLink";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { useContent } from "@/content";

export function Header() {
  const content = useContent();
  const { nav, site, ui } = content.site;
  return (
    <header className="relative border-b-2 border-ink bg-white">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-yellow focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
      >
        {ui.skipToContent}
      </a>
      <nav
        aria-label={ui.mainNav}
        className="mx-auto flex max-w-site items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:py-4"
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
        <ul className="m-0 hidden list-none flex-wrap items-center gap-x-7 gap-y-3 p-0 text-[15px] font-medium lg:flex">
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
        {/* Abaixo de 1024 px: só o Doe e o botão Menu, numa linha. */}
        <div className="flex items-center gap-3 lg:hidden">
          <SmartLink
            href={nav.cta.href}
            className="inline-block whitespace-nowrap rounded-lg bg-purple px-4 py-2 text-[15px] font-bold text-cream no-underline hover:bg-ink"
          >
            {ui.donateShort}
          </SmartLink>
          {/* O seletor de idioma vai dentro do menu, para o header caber numa linha em 360 px. */}
          <MobileMenu links={nav.links} label={ui.menu}>
            <LanguageSwitcher label={ui.languageNav} align="inline" />
          </MobileMenu>
        </div>
      </nav>
    </header>
  );
}
