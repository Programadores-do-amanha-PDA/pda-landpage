import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useContent } from "@/content";

/** Fechamento da página com o CTA "Apoie a próxima turma". */
export function SupportCta() {
  const content = useContent();
  const { permanence } = content.impacto;
  const { ui } = content.site;
  return (
    <section aria-label={ui.support} className="bg-ink bg-dots text-cream">
      <Container className="flex justify-center py-16 sm:py-20">
        <Button link={permanence.cta} variant="primary" />
      </Container>
    </section>
  );
}
