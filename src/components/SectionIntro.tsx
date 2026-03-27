import { useData } from "@/context/DataContext";

const SectionIntro = () => {
  const { data } = useData();

  return (
    <section id="intro" className="section-slide">
      <img
        src={data.intro.heroImg}
        alt="Carnaval de Santo Estêvão"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(18,12,6,0.35) 0%, rgba(18,12,6,0.55) 40%, rgba(18,12,6,0.95) 100%)" }} />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 flex flex-col items-center">
        <div className="ornament mb-6">
          <span className="gold-text text-sm small-caps font-medium">Apresentação Cultural</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-2 leading-tight cream-text" style={{ textShadow: "0 2px 30px rgba(0,0,0,0.5)" }}>
          {data.intro.title}
        </h1>
        <p className="text-xl md:text-2xl font-serif italic gold-light mb-10 tracking-wider">
          {data.intro.subtitle}
        </p>

        <div className="glass-strong p-6 md:p-8 max-w-2xl mx-auto">
          <p className="text-base md:text-lg leading-relaxed cream-text opacity-90">
            {data.intro.description}
          </p>
        </div>

        <div className="ornament mt-10">
          <span className="gold-text text-base">✦</span>
        </div>

        <div className="mt-8 animate-bounce opacity-50">
          <svg className="w-5 h-5 mx-auto gold-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default SectionIntro;
