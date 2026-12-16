import { existsSync } from "node:fs";
import path from "node:path";

import { Container } from "@/components/ui/Container";
import { useContent } from "@/content";
import { TALENT_AREAS, TALENTS, talentPhoto } from "@/content/talentos";

import { TalentsBrowser, type TalentCard, type TalentsUi } from "./TalentsBrowser";

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

/** Foto só se o arquivo existir em public/; sem ele, o card mostra o placeholder [FOTO NOME]. */
const photoIfExists = (id: string) => {
  const src = talentPhoto(id);
  return existsSync(path.join(process.cwd(), "public", src)) ? src : undefined;
};

/**
 * Contrate: vitrine de talentos. Este componente (servidor) monta os cards no idioma da página;
 * a busca, os filtros e o "ver mais" ficam no TalentsBrowser (cliente).
 */
export function Talents() {
  const content = useContent();
  const { talents } = content.contrate;
  const { ui } = content.site;

  const tech = (name: string) => talents.techLabels[name] ?? name;

  // Quem respondeu ao formulário vem primeiro; os demais (sem área) ficam no fim. Ordem alfabética.
  const sorted = [...TALENTS].sort(
    (a, b) => Number(!a.area) - Number(!b.area) || a.name.localeCompare(b.name, "pt-BR"),
  );

  const cards: TalentCard[] = sorted.map((t) => ({
    id: t.id,
    name: t.name,
    photo: photoIfExists(t.id),
    photoPlaceholder: ui.photoSpace(t.name),
    area: t.area,
    areaLabel: t.area ? talents.areas[t.area] : undefined,
    location: t.city && t.state ? `${t.city}, ${t.state}` : undefined,
    state: t.state,
    relocates: Boolean(t.relocation),
    relocationLabel: t.relocation ? talents.relocation[t.relocation] : undefined,
    techs: (t.techs ?? []).map(tech),
    // Busca também pelo nome da tecnologia em português (ex.: "HTML e CSS" em qualquer idioma).
    searchText: [t.name, t.city ?? "", ...(t.techs ?? []), ...(t.techs ?? []).map(tech)].join(" "),
    bio: t.bio ? (talents.bios[t.id] ?? t.bio) : undefined,
    turma: t.turma ? fill(talents.turma, { year: t.turma }) : undefined,
    linkedin: t.linkedin,
    linkedinLabel: fill(talents.linkedinLabel, { name: t.name }),
    github: t.github,
    githubLabel: fill(talents.githubLabel, { name: t.name }),
  }));

  const areas = TALENT_AREAS.filter((a) => TALENTS.some((t) => t.area === a)).map((a) => ({
    value: a,
    label: talents.areas[a],
  }));
  const states = Array.from(
    new Set(TALENTS.map((t) => t.state).filter((s): s is string => Boolean(s))),
  ).sort();

  const browserUi: TalentsUi = {
    searchLabel: talents.searchLabel,
    searchPlaceholder: talents.searchPlaceholder,
    areaLabel: talents.areaLabel,
    allAreas: talents.allAreas,
    stateLabel: talents.stateLabel,
    allStates: talents.allStates,
    clear: talents.clear,
    showMore: talents.showMore,
    count: talents.count,
    countOne: talents.countOne,
    noResults: talents.noResults,
    relocationFilter: talents.relocationFilter,
  };

  return (
    <section aria-labelledby="talentos-titulo" className="bg-white text-ink">
      <Container className="flex flex-col gap-10 py-20 sm:py-28">
        <div className="flex flex-col gap-6">
          <h2
            id="talentos-titulo"
            className="m-0 font-display text-[clamp(36px,5vw,72px)] font-normal uppercase leading-[1.02]"
          >
            {talents.title}
          </h2>
          <p className="m-0 max-w-[760px] text-[18px] leading-[1.6] sm:text-[20px]">
            {talents.lead}
          </p>
        </div>
        <TalentsBrowser cards={cards} areas={areas} states={states} ui={browserUi} />
      </Container>
    </section>
  );
}
