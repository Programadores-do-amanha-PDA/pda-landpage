"use client";

import { useLocale } from "next-intl";

import {
  LocalizedLink,
  routing,
  useLocalizedPathname,
} from "@/i18n/routing";

/** Nome de cada idioma escrito no próprio idioma (para leitores de tela). */
const NAMES: Record<string, string> = {
  pt: "Português",
  en: "English",
  es: "Español",
  fr: "Français",
};

/** Seletor de idioma do header: leva à mesma página no outro idioma. */
export function LanguageSwitcher({ label }: { label: string }) {
  const current = useLocale();
  const pathname = useLocalizedPathname();

  return (
    <ul
      aria-label={label}
      className="m-0 flex list-none items-center gap-1 p-0 text-[14px] font-bold"
    >
      {routing.locales.map((locale) => (
        <li key={locale}>
          {locale === current ? (
            <span
              aria-current="true"
              aria-label={NAMES[locale]}
              className="inline-block border-b-2 border-purple px-1.5 py-1 uppercase text-purple"
            >
              {locale}
            </span>
          ) : (
            <LocalizedLink
              href={pathname}
              locale={locale}
              lang={locale}
              hrefLang={locale}
              aria-label={NAMES[locale]}
              className="inline-block px-1.5 py-1 uppercase text-ink no-underline hover:text-purple"
            >
              {locale}
            </LocalizedLink>
          )}
        </li>
      ))}
    </ul>
  );
}
