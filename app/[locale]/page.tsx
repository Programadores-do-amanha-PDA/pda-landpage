import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { PageViewComponent } from "@/common/components";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Hero } from "@/components/home/Hero";
import { NumbersStrip } from "@/components/home/NumbersStrip";
import { Partners } from "@/components/home/Partners";
import { Pillars } from "@/components/home/Pillars";
import { ProblemSection } from "@/components/home/ProblemSection";
import { Proof } from "@/components/home/Proof";
import { SupportCards } from "@/components/home/SupportCards";
import { Testimonial } from "@/components/home/Testimonial";
import { NewSiteShell } from "@/components/layout/NewSiteShell";
import { getContent } from "@/content";
import { pageMetadata } from "@/i18n/metadata";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const { site } = getContent(params.locale).site;
  return pageMetadata({
    locale: params.locale,
    path: "/",
    title: site.defaultTitle,
    description: site.defaultDescription,
  });
}

export default function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  // Sem isto a página é montada a cada visita, em vez de sair pronta do cache.
  setRequestLocale(params.locale);

  return (
    <NewSiteShell>
      <Hero />
      <NumbersStrip />
      <ProblemSection />
      <Pillars />
      <Proof />
      <Testimonial />
      <SupportCards />
      <Partners />
      <ClosingCta />
      <PageViewComponent pageName="Home" />
    </NewSiteShell>
  );
}
