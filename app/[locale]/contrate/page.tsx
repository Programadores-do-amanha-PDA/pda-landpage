import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { PageViewComponent } from "@/common/components";
import { Hero } from "@/components/contrate/Hero";
import { Hire } from "@/components/contrate/Hire";
import { Talents } from "@/components/contrate/Talents";
import { NewSiteShell } from "@/components/layout/NewSiteShell";
import { getContent } from "@/content";
import { pageMetadata } from "@/i18n/metadata";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const { meta } = getContent(params.locale).contrate;
  return pageMetadata({
    locale: params.locale,
    path: "/contrate",
    title: meta.title,
    description: meta.description,
  });
}

export default function ContratePage({
  params,
}: {
  params: { locale: string };
}) {
  // Sem isto a página é montada a cada visita, em vez de sair pronta do cache.
  setRequestLocale(params.locale);

  return (
    <NewSiteShell>
      <Hero />
      <Talents />
      <Hire />
      <PageViewComponent pageName="Contrate" />
    </NewSiteShell>
  );
}
