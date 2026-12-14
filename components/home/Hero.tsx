import Image from "next/image";
import type { CSSProperties } from "react";

import { Button } from "@/components/ui/Button";
import { RichText } from "@/components/ui/RichText";
import { cx } from "@/components/ui/cx";
import { useContent } from "@/content";

/** Tamanho do texto de abertura em português (124 letras), com uma pequena folga. */
const LONG_LEAD_CHARS = 125;

export function Hero() {
  const content = useContent();
  const { hero } = content.home;
  // Largura (em em) da linha mais longa do título, estimada pelo número de letras da Anton
  // (cerca de 0,445 em cada), mais o espaço entre trechos e a folga das barras amarelas.
  // Limita a fonte à largura da coluna, para o título ficar em 3 linhas em todo idioma
  // e os botões caberem na primeira dobra.
  const titleEm = Math.max(
    ...hero.title.map(
      (line) =>
        line.reduce((n, s) => n + s.text.length, 0) * 0.445 +
        (line.length - 1) * 0.22 +
        line.filter((s) => s.mark === "bar").length * 0.24,
    ),
  );
  // Texto de abertura mais longo que o do português (es, fr): no celular, 16 px em vez
  // de 17 px, para ele não ganhar uma linha e o botão principal ficar acima do aviso de cookies.
  const longLead =
    hero.lead.reduce((n, s) => n + s.text.length, 0) > LONG_LEAD_CHARS;
  return (
    <section
      id="topo"
      aria-labelledby="hero-titulo"
      className="overflow-hidden bg-ink bg-dots text-cream"
    >
      <div className="flex flex-wrap items-stretch">
        <div className="flex min-w-0 flex-[999_1_600px] flex-col justify-center gap-4 pb-10 pt-5 pl-5 pr-5 [container-type:inline-size] sm:gap-8 sm:py-[clamp(32px,6svh,112px)] sm:pl-[max(32px,calc((100%-1280px)/2+32px))] sm:pr-12">
          {/* O título encolhe pela altura da tela e pela largura da coluna, para os botões caberem na primeira dobra. */}
          <h1
            id="hero-titulo"
            style={{ "--title-em": titleEm.toFixed(2) } as CSSProperties}
            className="m-0 flex flex-col items-start gap-[0.1em] font-display text-[clamp(40px,min(8.5vw,calc((100svh-420px)/3.6),calc(100cqi/var(--title-em))),150px)] font-normal uppercase leading-[1.08]"
          >
            {hero.title.map((line, i) => (
              <span
                key={i}
                className="flex flex-wrap items-center gap-x-[0.22em] gap-y-[0.1em]"
              >
                {/* Folga maior no topo da barra para o acento (o "Â" de PIRÂMIDE) ficar dentro dela. */}
                <RichText segments={line} barClassName="!pt-[0.16em]" />
              </span>
            ))}
          </h1>
          <p
            className={cx(
              "m-0 max-w-[640px] text-[17px] leading-[1.6] sm:text-[20px]",
              longLead && "max-sm:text-[16px]",
            )}
          >
            <RichText segments={hero.lead} />
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {/* No celular, padding menor para o texto do botão caber numa linha. */}
            <Button
              link={hero.primaryCta}
              variant="primary"
              className="max-sm:!px-5 max-sm:!text-[13px]"
            />
            <Button link={hero.secondaryCta} variant="outline" />
          </div>
        </div>
        <div className="relative min-h-[380px] min-w-0 flex-[1_1_420px] pr-4 sm:min-h-[520px]">
          <div className="relative h-full min-h-[380px] shadow-[16px_0_0_#EDDC12] sm:min-h-[520px]">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
