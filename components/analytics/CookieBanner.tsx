"use client";

import { useEffect, useState } from "react";

import { buttonClassName } from "@/components/ui/Button";

import { readConsent, saveConsent, type Consent } from "./consent";

/**
 * Aviso de cookies (LGPD). Some depois que a pessoa aceita ou recusa.
 * Compacto no celular e, no desktop, um card no canto direito (sobre a foto do
 * hero), para não cobrir os botões do hero na primeira visita.
 */
type Props = {
  /** Textos no idioma da página (content/site.ts, cookieBanner e ui.cookieBanner). */
  label: string;
  text: string;
  accept: string;
  decline: string;
};

export function CookieBanner({ label, text, accept, decline }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(readConsent() === null);
  }, []);

  if (!open) return null;

  function choose(value: Consent) {
    saveConsent(value);
    setOpen(false);
  }

  return (
    <section
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-50 border-t-4 border-yellow bg-ink text-cream sm:bottom-6 sm:left-auto sm:right-6 sm:w-[min(380px,calc(100vw-48px))] sm:border-4"
    >
      <div className="flex flex-col gap-2 px-5 py-2.5 sm:gap-4 sm:p-5">
        <p className="m-0 text-[13px] leading-[1.5] sm:text-[15px]">
          {text}
        </p>
        <div className="flex shrink-0 flex-wrap gap-3">
          <button
            type="button"
            onClick={() => choose("aceito")}
            className={buttonClassName(
              "pill-yellow",
              "cursor-pointer !px-5 !py-2 text-[14px] sm:!py-3",
            )}
          >
            {accept}
          </button>
          <button
            type="button"
            onClick={() => choose("recusado")}
            className={buttonClassName(
              "pill-outline",
              "cursor-pointer !px-5 !py-2 text-[14px] sm:!py-3",
            )}
          >
            {decline}
          </button>
        </div>
      </div>
    </section>
  );
}
