import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const withMDX = createMDX({});

const nextConfig: NextConfig = {
  trailingSlash: true,
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      /*
       * Scorciatoia per Gulliver Rock, da stampare su locandine e QR
       * code. E' un rewrite, non un redirect: l'indirizzo che resta
       * nella barra e' /grock/, la pagina servita e' quella vera sotto
       * /associazione-culturale/. Non c'e' nessun file in piu' da
       * mantenere: se un giorno la pagina si sposta, si cambia la sola
       * destinazione qui sotto.
       *
       * trailingSlash: true vale anche qui: /grock viene prima
       * reindirizzato a /grock/, poi riscritto.
       */
      {
        source: "/grock",
        destination: "/associazione-culturale/gulliver-rock",
      },
      {
        source: "/archivio/2025/",
        destination: "/archivio/2025/index.html",
      },
      {
        source: "/archivio/2025/:path+/",
        destination: "/archivio/2025/:path*/index.html",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/guide26",
        destination: "/guida26",
        permanent: true,
      },
    ];
  },
};

export default withMDX(nextConfig);
