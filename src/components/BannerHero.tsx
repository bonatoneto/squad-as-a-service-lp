import Container from "./Container";

export default function BannerHero() {
  return (
    <section id="hero" className="relative h-dvh w-full overflow-hidden">
      <video
        src="/video/hero-background.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-auto min-w-full min-h-full object-cover -z-10 bg-[linear-gradient(0deg, #D3D3D3 0%, #D3D3D3 100%)] bg-blend-color"
      ></video>
      <div className="absolute inset-0 bg-[#D3D3D3] mix-blend-color opacity-100"></div>
      <div className="absolute inset-0 bg-black opacity-75 md:opacity-50"></div>
      <Container>
        <div className="flex flex-col gap-4 justify-center md:justify-normal relative h-dvh font-space-grotesk text-beige font-light">
          <h2 className="text-5xl md:text-7xl md:relative md:top-32">
            Dê fim ao abandono de <b>projetos.</b> Tenha <b>squads de tecnologia e marketing</b>{" "}
            prontos para executar e <b>escalar seu negócio.</b>
          </h2>
          <p className="text-base font-medium leading-6 max-w-[472px] md:absolute md:right-0 md:bottom-48 mr-16 md:mr-0">
            Nosso modelo de Squads as a Service oferece equipes dedicadas e multifuncionais,
            adaptadas às necessidades do seu negócio. Ideal para empresas que desejam acelerar o
            desenvolvimento de produtos, melhorar os resultados de projetos e aumentar a agilidade
            sem a complexidade de gerenciar equipes internas.
          </p>
        </div>
      </Container>
    </section>
  );
}
