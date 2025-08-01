import { Metadata } from "next";
import Script from "next/script";

import BannerHero from "@/components/BannerHero";
import Brands from "@/components/Brands";
import CardsList from "@/components/CardsList";
import Clients from "@/components/Clients";
import Form from "@/components/Form/Form";
import Menu from "@/components/Menu";
import { PriceSection } from "@/components/Price";
import SEOSection from "@/components/SEOSection";

export const metadata: Metadata = {
  openGraph: {
    title: "MUDAR NOME - Agência de SEO Especializada | SEO para Empresas",
    description:
      "A Obra é uma agência digital especializada em SEO para empresas. Aumente sua visibilidade online com estratégias personalizadas e eficazes.",
    images: {
      width: 1200,
      height: 630,
      url: "https://obra-seo.netlify.app/images/seo-agencia.jpg",
    },
    type: "website",
    url: "https://obra-seo.netlify.app",
    siteName: "Obra",
    locale: "pt_BR",
  },
};

const jsonLD = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Obra - Agência de SEO Especializada | SEO para Empresas",
  description:
    "A Obra é uma agência digital especializada em SEO para empresas. Aumente sua visibilidade online com estratégias personalizadas que geram resultados reais.",
  url: "https://obra-seo.netlify.app",
  publisher: {
    "@type": "Organization",
    name: "Obra",
    url: "https://obra-seo.netlify.app",
    logo: {
      "@type": "ImageObject",
      url: "/og-image.png",
      width: "500",
      height: "100",
    },
    sameAs: [
      "https://twitter.com/seu_username",
      "https://www.facebook.com/seupaginadigital",
      "https://www.linkedin.com/company/suamarca",
    ],
  },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: "/og-image.png",
    width: 1200,
    height: 628,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: "https://obra-seo.netlify.app?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export default function Home() {
  return (
    <>
      <Script
        id="json-ld"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLD) }}
      />
      <main>
        <Menu />
        <BannerHero />
        <Brands />
        <Clients />
        <SEOSection />
        <CardsList />
        <PriceSection />
        <Form />
      </main>
    </>
  );
}
