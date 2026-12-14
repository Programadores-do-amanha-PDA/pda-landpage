import type { AnchorHTMLAttributes } from "react";

import { LocalizedLink, type Pathname } from "@/i18n/routing";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "popover"> & {
  href: string;
};

/**
 * Rotas internas usam o Link do next-intl, que põe o idioma e traduz o endereço
 * (ex.: "/sobre#transparencia" vira /en/about#transparencia).
 * Links externos, mailto e âncoras usam <a>.
 */
export function SmartLink({ href, children, ...rest }: Props) {
  if (href.startsWith("/")) {
    const [pathname, hash] = href.split("#");
    return (
      <LocalizedLink
        href={{ pathname: pathname as Pathname, ...(hash ? { hash } : {}) }}
        {...rest}
      >
        {children}
      </LocalizedLink>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
