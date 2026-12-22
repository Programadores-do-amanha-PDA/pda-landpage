import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { PageViewComponent } from "@/common/components";
import { NewSiteShell } from "@/components/layout/NewSiteShell";
import { getContent } from "@/content";
import { pageMetadata } from "@/i18n/metadata";
import { Board } from "@/components/sobre/Board";
import { Contact } from "@/components/sobre/Contact";
import { Hero } from "@/components/sobre/Hero";
import { Mission } from "@/components/sobre/Mission";
import { Transparency } from "@/components/sobre/Transparency";
import { Media } from "@/components/sobre/Media";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const { meta } = getContent(params.locale).sobre;
  return pageMetadata({
    locale: params.locale,
    path: "/sobre",
    title: meta.title,
    description: meta.description,
  });
}

export default function SobrePage({
  params,
}: {
  params: { locale: string };
}) {
  // Sem isto a página é montada a cada visita, em vez de sair pronta do cache.
  setRequestLocale(params.locale);

  return (
    <NewSiteShell>
      <Hero />
      <Mission />
      <Board />
      <Transparency />
      <Media />
      <Contact />
      <PageViewComponent pageName="Sobre" />
    </NewSiteShell>
  );
}
