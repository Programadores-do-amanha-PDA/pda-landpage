import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        // O subdomínio de doação (antigo site do Tilda) leva para a página /doe.
        source: "/:path*",
        has: [{ type: "host", value: "doe.programadoresdoamanha.org.br" }],
        destination: "https://programadoresdoamanha.org.br/pt/doe",
        permanent: true,
      },
      {
        // A raiz vai sempre para /pt. Permanente (308) para o Google tratar /pt como o
        // endereço da Home; sem isso o next-intl redireciona com 307.
        source: "/",
        destination: "/pt",
        permanent: true,
      },
      {
        // "Contrate um talento" saiu de /empresas para /contrate (nov/2026). O redirect é
        // temporário porque /empresas vai virar a página de empresas que querem doar.
        source: "/pt/empresas",
        destination: "/pt/contrate",
        permanent: false,
      },
      {
        source: "/en/empresas",
        destination: "/en/hire",
        permanent: false,
      },
      {
        // A página antiga /who-we-are só existe em português e inglês.
        source: "/:locale(es|fr)/who-we-are",
        destination: "/en/who-we-are",
        permanent: false,
      },
      // A página antiga /hire-a-talent saiu do ar (dez/2026): os endereços antigos vão para /contrate.
      { source: "/hire-a-talent", destination: "/pt/contrate", permanent: true },
      { source: "/contrate-um-talento", destination: "/pt/contrate", permanent: true },
      { source: "/pt/hire-a-talent", destination: "/pt/contrate", permanent: true },
      { source: "/pt/contrate-um-talento", destination: "/pt/contrate", permanent: true },
      { source: "/en/hire-a-talent", destination: "/en/hire", permanent: true },
      { source: "/en/contrate-um-talento", destination: "/en/hire", permanent: true },
      { source: "/es/hire-a-talent", destination: "/es/contrata", permanent: true },
      { source: "/fr/hire-a-talent", destination: "/fr/recruter", permanent: true },
    ];
  },

  async rewrites() {
    return [
      {
        destination: "/pt/who-we-are",
        source: "/pt/quem-somos",
      },
    ];
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.gravatar.com",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
