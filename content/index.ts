// Conteúdo das páginas novas em cada idioma. O português (content/*.ts) é a fonte:
// as traduções em content/en, content/es e content/fr têm a mesma estrutura, conferida pelo TypeScript.
import { useLocale } from "next-intl";

import type { Locale } from "@/i18n/routing";

import * as ptContrate from "./contrate";
import * as ptDoe from "./doe";
import * as ptHome from "./home";
import * as ptImpacto from "./impacto";
import * as ptSite from "./site";
import * as ptSobre from "./sobre";
import * as enContrate from "./en/contrate";
import * as enDoe from "./en/doe";
import * as enHome from "./en/home";
import * as enImpacto from "./en/impacto";
import * as enSite from "./en/site";
import * as enSobre from "./en/sobre";
import * as esContrate from "./es/contrate";
import * as esDoe from "./es/doe";
import * as esHome from "./es/home";
import * as esImpacto from "./es/impacto";
import * as esSite from "./es/site";
import * as esSobre from "./es/sobre";
import * as frContrate from "./fr/contrate";
import * as frDoe from "./fr/doe";
import * as frHome from "./fr/home";
import * as frImpacto from "./fr/impacto";
import * as frSite from "./fr/site";
import * as frSobre from "./fr/sobre";

const pt = {
  site: ptSite,
  home: ptHome,
  impacto: ptImpacto,
  sobre: ptSobre,
  doe: ptDoe,
  contrate: ptContrate,
};

export type Content = typeof pt;

const CONTENT: Record<Locale, Content> = {
  pt,
  en: {
    site: enSite,
    home: enHome,
    impacto: enImpacto,
    sobre: enSobre,
    doe: enDoe,
    contrate: enContrate,
  },
  es: {
    site: esSite,
    home: esHome,
    impacto: esImpacto,
    sobre: esSobre,
    doe: esDoe,
    contrate: esContrate,
  },
  fr: {
    site: frSite,
    home: frHome,
    impacto: frImpacto,
    sobre: frSobre,
    doe: frDoe,
    contrate: frContrate,
  },
};

export function getContent(locale: string): Content {
  return CONTENT[locale as Locale] ?? pt;
}

/** Conteúdo do idioma da página. Só para componentes de servidor (não use em "use client"). */
export function useContent(): Content {
  return getContent(useLocale());
}
