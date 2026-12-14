import type { Metadata } from "next";

import { PageViewComponent } from "@/common/components";
import { Hero } from "@/components/contrate/Hero";
import { Hire } from "@/components/contrate/Hire";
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

export default function ContratePage() {
  return (
    <NewSiteShell>
      <Hero />
      <Hire />
      <PageViewComponent pageName="Contrate" />
    </NewSiteShell>
  );
}
