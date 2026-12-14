"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useLocale } from "next-intl";

import { LocalizedLink, routing, useLocalizedPathname } from "@/i18n/routing";

/** Nome de cada idioma escrito no próprio idioma. */
const NAMES: Record<string, string> = {
  pt: "Português",
  en: "English",
  es: "Español",
  fr: "Français",
};

/** Bandeiras em SVG (o site não usa emoji). Inglês usa a bandeira dos EUA. */
function Flag({ locale }: { locale: string }) {
  let flag: JSX.Element;
  switch (locale) {
    case "pt":
      flag = (
        <svg viewBox="0 0 20 20" preserveAspectRatio="xMidYMid slice">
          <rect width="20" height="20" fill="#009C3B" />
          <polygon points="10,3 19,10 10,17 1,10" fill="#FFDF00" />
          <circle cx="10" cy="10" r="4" fill="#002776" />
        </svg>
      );
      break;
    case "en":
      flag = (
        <svg viewBox="0 0 26 26" preserveAspectRatio="xMidYMid slice">
          <rect width="26" height="26" fill="#FFFFFF" />
          {[0, 4, 8, 12, 16, 20, 24].map((y) => (
            <rect key={y} y={y} width="26" height="2" fill="#B22234" />
          ))}
          <rect width="12" height="14" fill="#3C3B6E" />
        </svg>
      );
      break;
    case "es":
      flag = (
        <svg viewBox="0 0 20 20" preserveAspectRatio="xMidYMid slice">
          <rect width="20" height="20" fill="#AA151B" />
          <rect y="5" width="20" height="10" fill="#F1BF00" />
        </svg>
      );
      break;
    default:
      flag = (
        <svg viewBox="0 0 21 21" preserveAspectRatio="xMidYMid slice">
          <rect width="7" height="21" fill="#002654" />
          <rect x="7" width="7" height="21" fill="#FFFFFF" />
          <rect x="14" width="7" height="21" fill="#CE1126" />
        </svg>
      );
  }
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-6 w-6 shrink-0 overflow-hidden rounded-full border border-ink/20 [&>svg]:h-full [&>svg]:w-full"
    >
      {flag}
    </span>
  );
}

/**
 * Seletor de idioma do header: um botão com a bandeira e a sigla do idioma
 * atual abre a lista dos idiomas, que leva à mesma página no outro idioma.
 */
export function LanguageSwitcher({
  label,
  align = "right",
}: {
  label: string;
  /**
   * "right": lista flutuante alinhada à direita (header do desktop).
   * "inline": a lista abre no lugar, empurrando o conteúdo (menu do celular).
   */
  align?: "right" | "inline";
}) {
  const current = useLocale();
  const pathname = useLocalizedPathname();
  const [open, setOpen] = useState(false);
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${NAMES[current]}`}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-transparent bg-transparent px-2 py-1.5 font-mono text-[15px] font-bold uppercase text-ink hover:border-ink/20"
      >
        <Flag locale={current} />
        {current}
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={open ? "rotate-180" : undefined}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <ul
        id={listId}
        hidden={!open}
        aria-label={label}
        className={`m-0 mt-2 list-none rounded-2xl border-2 border-ink bg-white p-2 ${
          align === "right"
            ? "absolute right-0 top-full z-50 w-max min-w-[200px]"
            : "w-full max-w-[280px]"
        }`}
      >
        {routing.locales.map((locale) => (
          <li key={locale}>
            {locale === current ? (
              <span
                aria-current="true"
                className="flex items-center gap-3 rounded-lg bg-cream px-3 py-2.5 text-[16px] font-bold text-purple"
              >
                <Flag locale={locale} />
                {NAMES[locale]}
              </span>
            ) : (
              <LocalizedLink
                href={pathname}
                locale={locale}
                lang={locale}
                hrefLang={locale}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[16px] font-medium text-ink no-underline hover:bg-cream hover:text-purple"
              >
                <Flag locale={locale} />
                {NAMES[locale]}
              </LocalizedLink>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
