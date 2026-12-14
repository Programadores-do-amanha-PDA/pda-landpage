import type { Metadata } from "next";

import { PageViewComponent } from "@/common/components";
import { Destination } from "@/components/doe/Destination";
import { DoareScript } from "@/components/doe/DoareScript";
import { Hero } from "@/components/doe/Hero";
import { Result } from "@/components/doe/Result";
import { Ways } from "@/components/doe/Ways";
import { NewSiteShell } from "@/components/layout/NewSiteShell";
import { getContent } from "@/content";
import { pageMetadata } from "@/i18n/metadata";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const { meta } = getContent(params.locale).doe;
  return pageMetadata({
    locale: params.locale,
    path: "/doe",
    title: meta.title,
    description: meta.description,
  });
}

export default function DoePage() {
  return (
    <NewSiteShell>
      <Hero />
      <Destination />
      <Ways />
      <Result />
      <DoareScript />
      <PageViewComponent pageName="Doe" />
    </NewSiteShell>
  );
}
