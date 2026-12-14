import { defineRouting } from "next-intl/routing";
import {
  createNavigation,
  createSharedPathnamesNavigation,
} from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["pt", "en", "es", "fr"],

  defaultLocale: "pt",

  // O hreflang das páginas novas sai nas metatags de cada página (generateMetadata),
  // não no cabeçalho Link do next-intl, que anunciaria es e fr também nas páginas antigas.
  alternateLinks: false,

  // Endereços de cada página em cada idioma. A chave é a pasta em app/[locale].
  // Sem acento nos endereços, para os links não quebrarem ao serem copiados.
  pathnames: {
    "/": "/",
    "/impacto": {
      pt: "/impacto",
      en: "/impact",
      es: "/impacto",
      fr: "/impact",
    },
    "/sobre": {
      pt: "/sobre",
      en: "/about",
      es: "/quienes-somos",
      fr: "/a-propos",
    },
    "/doe": {
      pt: "/doe",
      en: "/donate",
      es: "/donar",
      fr: "/faire-un-don",
    },
    "/contrate": {
      pt: "/contrate",
      en: "/hire",
      es: "/contrata",
      fr: "/recruter",
    },
    // Páginas antigas: só em pt e en (es e fr redirecionam para en no next.config.mjs).
    "/who-we-are": "/who-we-are",
    "/hire-a-talent": "/hire-a-talent",
  },
});

export type Locale = (typeof routing.locales)[number];
export type Pathname = keyof typeof routing.pathnames;

export const isLocale = (value: string): value is Locale =>
  routing.locales.includes(value as Locale);

/** Navegação das páginas antigas (common/ e modules/): o endereço é o mesmo em todo idioma. */
export const { Link, redirect, usePathname, useRouter } =
  createSharedPathnamesNavigation({
    locales: routing.locales,
    defaultLocale: routing.defaultLocale,
  });

/** Navegação das páginas novas: traduz o endereço para o idioma (ex.: /impacto → /en/impact). */
export const {
  Link: LocalizedLink,
  usePathname: useLocalizedPathname,
  getPathname,
} = createNavigation(routing);
