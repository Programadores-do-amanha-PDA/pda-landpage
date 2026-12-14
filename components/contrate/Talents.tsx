import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { useContent } from "@/content";

const firstName = (name: string) => name.split(" ")[0].toUpperCase();

const linkClass =
  "flex min-h-[40px] flex-1 items-center justify-center rounded-lg px-2 font-mono text-[12px] font-bold uppercase tracking-[0.08em] no-underline sm:text-[13px]";

/** Contrate: vitrine com foto, nome e links (LinkedIn e GitHub) dos talentos. */
export function Talents() {
  const content = useContent();
  const { talents } = content.contrate;
  const { ui } = content.site;
  return (
    <section aria-labelledby="talentos-titulo" className="bg-white text-ink">
      <Container className="flex flex-col gap-12 py-20 sm:py-28">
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
        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {talents.people.map((person) => (
            <li
              key={person.name}
              className="flex flex-col overflow-hidden rounded-2xl border-2 border-ink bg-white"
            >
              {person.photo ? (
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div
                  role="img"
                  aria-label={ui.photoSpace(person.name)}
                  className="flex aspect-[4/5] w-full items-center justify-center bg-purple-mid p-3 text-center text-[12px] text-cream sm:text-[13px]"
                >
                  [FOTO {firstName(person.name)}]
                </div>
              )}
              <div className="flex flex-1 flex-col gap-4 p-3 sm:p-5">
                <h3 className="m-0 font-display text-[20px] font-normal uppercase leading-[1.05] sm:text-[24px]">
                  {person.name}
                </h3>
                <div className="mt-auto flex flex-col gap-2 sm:flex-row">
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={talents.linkedinLabel(person.name)}
                    className={`${linkClass} bg-ink text-cream hover:bg-purple`}
                  >
                    LinkedIn
                  </a>
                  {person.github && (
                    <a
                      href={person.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={talents.githubLabel(person.name)}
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
      </Container>
    </section>
  );
}
