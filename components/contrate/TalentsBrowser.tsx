"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

export type TalentCard = {
  id: string;
  name: string;
  photo?: string;
  photoPlaceholder: string;
  area?: string;
  areaLabel?: string;
  location?: string;
  state?: string;
  /** Topa mudar de cidade ("sim" ou "a combinar"). */
  relocates: boolean;
  relocationLabel?: string;
  techs: string[];
  searchText: string;
  bio?: string;
  turma?: string;
  linkedin: string;
  linkedinLabel: string;
  github?: string;
  githubLabel: string;
};

export type TalentsUi = {
  searchLabel: string;
  searchPlaceholder: string;
  areaLabel: string;
  allAreas: string;
  stateLabel: string;
  allStates: string;
  clear: string;
  showMore: string;
  /** {shown} e {total}. */
  count: string;
  countOne: string;
  noResults: string;
  relocationFilter: string;
};

type Props = {
  cards: TalentCard[];
  areas: { value: string; label: string }[];
  states: string[];
  ui: TalentsUi;
};

const PAGE = 12;

/** Minúsculas e sem acento, para a busca achar "joao" em "João". */
const normalize = (text: string) =>
  text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const firstName = (name: string) => name.split(" ")[0].toUpperCase();

const chip =
  "min-h-[40px] rounded-lg border-2 px-4 font-mono text-[13px] font-bold uppercase tracking-[0.08em]";

const linkClass =
  "flex min-h-[40px] flex-1 items-center justify-center rounded-lg px-2 font-mono text-[12px] font-bold uppercase tracking-[0.08em] no-underline sm:text-[13px]";

/** Busca, filtros por área e estado, e lista de cards com "ver mais". */
export function TalentsBrowser({ cards, areas, states, ui }: Props) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");
  const [state, setState] = useState("");
  const [relocates, setRelocates] = useState(false);
  const [limit, setLimit] = useState(PAGE);

  const filtered = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    return cards.filter((card) => {
      if (area && card.area !== area) return false;
      if (state && card.state !== state) return false;
      if (relocates && !card.relocates) return false;
      const text = normalize(card.searchText);
      return terms.every((term) => text.includes(term));
    });
  }, [cards, query, area, state, relocates]);

  const visible = filtered.slice(0, limit);
  const hasFilters = Boolean(query || area || state || relocates);

  // Toda mudança de filtro volta para a primeira página.
  const update = (fn: () => void) => {
    fn();
    setLimit(PAGE);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-5" role="search">
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          <label className="flex flex-1 flex-col gap-2">
            <span className="text-[15px] font-bold">{ui.searchLabel}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => update(() => setQuery(e.target.value))}
              placeholder={ui.searchPlaceholder}
              className="min-h-[48px] w-full rounded-lg border-2 border-ink bg-white px-4 font-mono text-[16px] text-ink placeholder:text-ink/60"
            />
          </label>
          <label className="flex flex-col gap-2 md:w-[240px]">
            <span className="text-[15px] font-bold">{ui.stateLabel}</span>
            <select
              value={state}
              onChange={(e) => update(() => setState(e.target.value))}
              className="min-h-[48px] w-full rounded-lg border-2 border-ink bg-white px-3 font-mono text-[16px] text-ink"
            >
              <option value="">{ui.allStates}</option>
              {states.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div role="group" aria-label={ui.areaLabel} className="flex flex-wrap gap-2">
          {[{ value: "", label: ui.allAreas }, ...areas].map((option) => {
            const active = area === option.value;
            return (
              <button
                key={option.value || "todas"}
                type="button"
                aria-pressed={active}
                onClick={() => update(() => setArea(option.value))}
                className={`${chip} ${
                  active
                    ? "border-ink bg-yellow text-ink"
                    : "border-ink/25 bg-white text-ink hover:border-ink"
                }`}
              >
                {option.label}
              </button>
            );
          })}
          <button
            type="button"
            aria-pressed={relocates}
            onClick={() => update(() => setRelocates((v) => !v))}
            className={`${chip} sm:ml-3 ${
              relocates
                ? "border-ink bg-yellow text-ink"
                : "border-purple/40 bg-white text-purple hover:border-purple"
            }`}
          >
            {ui.relocationFilter}
          </button>
          {hasFilters && (
            <button
              type="button"
              onClick={() =>
                update(() => {
                  setQuery("");
                  setArea("");
                  setState("");
                  setRelocates(false);
                })
              }
              className="min-h-[40px] px-2 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-purple underline underline-offset-4"
            >
              {ui.clear}
            </button>
          )}
        </div>
      </div>

      <p aria-live="polite" className="m-0 text-[15px]">
        {filtered.length === 0
          ? ui.noResults
          : filtered.length === 1
            ? ui.countOne
            : ui.count
              .replace("{shown}", String(visible.length))
              .replace("{total}", String(filtered.length))}
      </p>

      {visible.length > 0 && (
        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((card) => (
            <li
              key={card.id}
              className="flex flex-col gap-4 rounded-2xl border-2 border-ink bg-white p-5"
            >
              <div className="flex items-center gap-4">
                {card.photo ? (
                  <div className="relative size-[76px] shrink-0 overflow-hidden rounded-full bg-purple-mid">
                    <Image
                      src={card.photo}
                      alt={card.name}
                      fill
                      sizes="76px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    role="img"
                    aria-label={card.photoPlaceholder}
                    className="flex size-[76px] shrink-0 items-center justify-center rounded-full bg-purple-mid p-2 text-center text-[10px] leading-tight text-cream"
                  >
                    [FOTO {firstName(card.name)}]
                  </div>
                )}
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="m-0 font-display text-[22px] font-normal uppercase leading-[1.05]">
                    {card.name}
                  </h3>
                  {card.areaLabel && (
                    <p className="m-0 text-[14px] font-bold text-purple">{card.areaLabel}</p>
                  )}
                  {card.location && <p className="m-0 text-[14px]">{card.location}</p>}
                  {card.relocationLabel && (
                    <p className="m-0 mt-1 self-start rounded-md bg-cream px-2 py-0.5 text-[13px] font-bold">
                      {card.relocationLabel}
                    </p>
                  )}
                </div>
              </div>
              {card.bio && <p className="m-0 text-[15px] leading-[1.55]">{card.bio}</p>}
              {card.techs.length > 0 && (
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {card.techs.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-ink/30 px-2 py-0.5 text-[13px]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-auto flex flex-col gap-3">
                {card.turma && <p className="m-0 text-[13px] text-ink/80">{card.turma}</p>}
                <div className="flex gap-2">
                  <a
                    href={card.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={card.linkedinLabel}
                    className={`${linkClass} bg-ink text-cream hover:bg-purple`}
                  >
                    LinkedIn
                  </a>
                  {card.github && (
                    <a
                      href={card.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={card.githubLabel}
                      className={`${linkClass} border-2 border-ink text-ink hover:bg-cream`}
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {filtered.length > visible.length && (
        <div>
          <button
            type="button"
            onClick={() => setLimit((n) => n + PAGE)}
            className="inline-flex min-h-[52px] items-center gap-3 rounded-lg bg-yellow px-6 font-mono text-[15px] font-bold uppercase tracking-[0.08em] text-ink hover:bg-ink hover:text-yellow"
          >
            {ui.showMore}
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      )}
    </div>
  );
}
