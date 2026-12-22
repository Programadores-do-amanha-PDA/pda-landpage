import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { PageViewComponent } from "@/common/components";
import { CurveSection } from "@/components/impacto/CurveSection";
import { Highlights } from "@/components/impacto/Highlights";
import { Opening } from "@/components/impacto/Opening";
import { Permanence } from "@/components/impacto/Permanence";
import { PyramidSection } from "@/components/impacto/PyramidSection";
import { Stories } from "@/components/impacto/Stories";
import { SupportCta } from "@/components/impacto/SupportCta";
import { NewSiteShell } from "@/components/layout/NewSiteShell";
import { getContent } from "@/content";
import { pageMetadata } from "@/i18n/metadata";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const { meta } = getContent(params.locale).impacto;
  return pageMetadata({
    locale: params.locale,
    path: "/impacto",
    title: meta.title,
    description: meta.description,
  });
}

export default function ImpactoPage({
  params,
}: {
  params: { locale: string };
}) {
  // Sem isto a página é montada a cada visita, em vez de sair pronta do cache.
  setRequestLocale(params.locale);

  return (
    <NewSiteShell>
      <Opening />
      <PyramidSection />
      <CurveSection />
      <Highlights />
      <Stories />
      <Permanence />
      <SupportCta />
      <PageViewComponent pageName="Impacto" />
    </NewSiteShell>
  );
}
