import { getRequestConfig } from "next-intl/server";
import { isLocale, routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  // Sem middleware (ex.: /robots.txt, /teste-404) o locale chega undefined ou inválido.
  // Antes isso virava import de "./messages/undefined.json" e erro 500.
  if (!locale || !isLocale(locale)) {
    locale = routing.defaultLocale;
  }

  // As mensagens servem só às páginas antigas, que existem em pt e en.
  // Em es e fr elas redirecionam para en, então es e fr usam as mensagens em inglês.
  const messagesLocale = locale === "pt" ? "pt" : "en";

  return {
    locale,
    messages: (await import(`./messages/${messagesLocale}.json`)).default,
  };
});
