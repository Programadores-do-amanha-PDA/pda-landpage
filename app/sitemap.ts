import type { MetadataRoute } from "next";

import { getContent } from "@/content";
import { localizedPath } from "@/i18n/metadata";
import { routing, type Pathname } from "@/i18n/routing";

const SITE_URL = "https://programadoresdoamanha.org.br";

// Páginas novas: uma entrada por idioma, com o endereço traduzido e as alternativas.
const pages: { path: Pathname; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/impacto", priority: 0.9 },
  { path: "/sobre", priority: 0.7 },
  { path: "/doe", priority: 0.7 },
  { path: "/contrate", priority: 0.7 },
];

// Páginas antigas: só em português e inglês, com o mesmo endereço.
const legacyPaths = ["/who-we-are", "/hire-a-talent"];

export default function sitemap(): MetadataRoute.Sitemap {
  const localized = pages.flatMap(({ path, priority }) => {
    const languages: Record<string, string> = {};
    for (const l of routing.locales) {
      languages[getContent(l).site.ui.htmlLang] =
        `${SITE_URL}${localizedPath(l, path)}`;
    }
    return routing.locales.map((locale) => ({
      url: `${SITE_URL}${localizedPath(locale, path)}`,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });

  const legacy = legacyPaths.map((path) => ({
    url: `${SITE_URL}/pt${path}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    alternates: {
      languages: {
        "pt-BR": `${SITE_URL}/pt${path}`,
        en: `${SITE_URL}/en${path}`,
      },
    },
  }));

  return [...localized, ...legacy];
}
