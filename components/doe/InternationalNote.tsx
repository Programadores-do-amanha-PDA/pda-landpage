import { useContent } from "@/content";
import { cx } from "@/components/ui/cx";

/** Aviso para quem doa de fora do Brasil (só nas traduções; em pt não aparece). */
export function InternationalNote({
  className,
  linkClassName,
}: {
  className?: string;
  linkClassName?: string;
}) {
  const { international } = useContent().doe;
  if (!international) return null;

  return (
    <p className={cx("m-0 max-w-[760px] text-[15px] leading-[1.55]", className)}>
      {international.text}{" "}
      <a
        href={international.contact.href}
        className={cx("break-all font-bold underline", linkClassName)}
      >
        {international.contact.label}
      </a>
      .
    </p>
  );
}
