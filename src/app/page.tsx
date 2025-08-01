import BannerHero from "@/components/BannerHero";
import Brands from "@/components/Brands";
import CardsList from "@/components/CardsList";
import Clients from "@/components/Clients";
import Form from "@/components/Form/Form";
import Menu from "@/components/Menu";
import { PriceSection } from "@/components/Price";
import SEOSection from "@/components/SEOSection";

export default function Home() {
  return (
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
  );
}
