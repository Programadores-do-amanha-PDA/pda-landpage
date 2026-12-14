"use client";

import { useEffect, useId, useState, type ReactNode } from "react";

import { SmartLink } from "@/components/ui/SmartLink";
import type { LinkItem } from "@/content/types";

/**
 * Menu do celular e do tablet: um botão "Menu" abre a lista de links embaixo
 * do header. Assim o header fica numa linha só e o hero aparece mais cedo.
 */
export function MobileMenu({
  links,
  label,
  children,
}: {
  links: LinkItem[];
  /** Texto do botão, no idioma da página. */
  label: string;
  /** Conteúdo extra no fim do painel (o seletor de idioma). */
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-ink bg-white px-3 py-2 font-mono text-[15px] font-bold text-ink"
      >
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          {open ? (
            <>
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </>
          ) : (
            <>
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </>
          )}
        </svg>
        {label}
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 border-b-2 border-ink bg-white px-5 pb-4 pt-1"
      >
        <ul className="m-0 list-none p-0">
          {links.map((link) => (
            <li key={link.label} className="border-t border-ink/15">
              <SmartLink
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-4 text-[17px] font-medium text-ink no-underline hover:text-purple"
              >
                {link.label}
              </SmartLink>
            </li>
          ))}
        </ul>
        {children && (
          // Fecha o menu ao escolher um idioma (não ao abrir a lista).
          <div
            className="border-t border-ink/15 pt-4"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a")) setOpen(false);
            }}
          >
            {children}
          </div>
        )}
      </div>
    </>
  );
}
