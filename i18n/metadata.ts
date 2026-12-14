import type { Metadata } from "next";

import { getContent } from "@/content";

import { getPathname, routing, type Pathname } from "./routing";

/** Endereço da página no idioma, com o prefixo (ex.: /impacto em en → /en/impact). */
export const localizedPath = (locale: string, path: Pathname) =>
  getPathname({ locale, href: path });

/**
 * Metatags das páginas novas: título, descrição, canonical, hreflang dos 4 idiomas
 * (x-default em português) e Open Graph no idioma da página.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: string;
  path: Pathname;
  title: string;
  description: string;
}): Metadata {
  const { site, home } = getContent(locale);
  const url = localizedPath(locale, path);

  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[getContent(l).site.ui.htmlLang] = localizedPath(l, path);
  }
  languages["x-default"] = localizedPath(routing.defaultLocale, path);

  return {
    title: { absolute: title },
    description,
    keywords: site.site.keywords,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      locale: site.ui.ogLocale,
      images: [
        {
          url: home.hero.image.src,
          width: home.hero.image.width,
          height: home.hero.image.height,
          alt: home.hero.image.alt,
        },
      ],
    },
  };
}
