import { GoogleTagManager } from "@next/third-parties/google";
import type { Metadata } from "next";

import "./globals.css";
import { blaakBlack, sora, spaceGrotesk } from "../font";

export const metadata: Metadata = {
  title: "MUDAR NOME!! SEO Especializada | SEO para Empresas",
  description:
    "A Obra é uma agência digital especializada em SEO para empresas. Aumente sua visibilidade online com estratégias personalizadas que geram resultados reais. Descubra como podemos transformar sua presença digital!",
  alternates: {
    canonical: "https://seo.obra.ag/",
  },
  icons: {
    icon: [
      {
        url: "./favicons/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      { url: "./favicons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      {
        url: "./favicons/android-icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/favicons/apple-touch-icon.png",
        sizes: "152x152",
        type: "image/png",
      },
      {
        url: "./favicons/apple-touch-icon.png",
        sizes: "144x144",
        type: "image/png",
      },
      {
        url: "./favicons/apple-touch-icon.png",
        sizes: "120x120",
        type: "image/png",
      },
      {
        url: "./favicons/apple-touch-icon.png",
        sizes: "114x114",
        type: "image/png",
      },
      {
        url: "./favicons/apple-touch-icon.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        url: "./favicons/apple-touch-icon.png",
        sizes: "76x76",
        type: "image/png",
      },
      {
        url: "./favicons/apple-touch-icon.png",
        sizes: "72x72",
        type: "image/png",
      },
      {
        url: "./favicons/apple-touch-icon.png",
        sizes: "60x60",
        type: "image/png",
      },
      {
        url: "./favicons/apple-touch-icon.png",
        sizes: "57x57",
        type: "image/png",
      },
    ],
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <GoogleTagManager gtmId="GTM-KGXT26HL" />
      <body
        className={`${spaceGrotesk.variable} ${blaakBlack.variable} ${sora.variable} overflow-x-hidden antialiased bg-darkest`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://gtm.obra.ag/ns.html?id=GTM-KGXT26HL"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {children}
      </body>
    </html>
  );
}
