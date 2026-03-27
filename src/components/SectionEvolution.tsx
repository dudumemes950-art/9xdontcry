import { useData } from "@/context/DataContext";

const SectionEvolution = () => {
  const { data } = useData();

  return (
    <section id="evolucao" className="section-slide" style={{ background: "hsl(25, 18%, 8%)" }}>
      <div className="glow-orb w-80 h-80 top-20 right-0" style={{ background: "hsl(35, 50%, 35%)" }} />
      <div className="glow-orb w-64 h-64 bottom-10 left-20" style={{ background: "hsl(25, 40%, 25%)" }} />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <div className="ornament mb-3">
            <span className="gold-text text-sm small-caps font-medium">Crescimento</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold cream-text small-caps tracking-wide">
            Evolução
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-5">
          {/* Left content - 3 cols */}
          <div className="md:col-span-3 flex flex-col gap-5">
            <div className="glass-warm p-6">
              <h3 className="font-serif text-xl font-semibold gold-text small-caps mb-4">{data.evolution.card1Title}</h3>
              <p className="cream-text opacity-80 leading-relaxed text-base mb-5">
                {data.evolution.card1Text}
              </p>
              <div className="image-frame">
                <img src={data.evolution.evolutionImg} alt="Trio elétrico" className="w-full h-44 object-cover" loading="lazy" width={1200} height={800} />
              </div>
            </div>

            <div className="glass-warm p-6">
              <h3 className="font-serif text-xl font-semibold gold-text small-caps mb-3">{data.evolution.card2Title}</h3>
              <p className="cream-text opacity-80 leading-relaxed text-base">
                {data.evolution.card2Text}
              </p>
            </div>
          </div>

          {/* Right image - 2 cols */}
          <div className="md:col-span-2 flex flex-col gap-5">
            <div className="image-frame flex-1">
              <img src={data.evolution.heroImg} alt="Carnaval" className="w-full h-full object-cover min-h-[250px]" loading="lazy" width={1920} height={1080} />
            </div>
            <div className="glass-quote p-5 text-center">
              <p className="text-sm font-serif italic gold-light">
                {data.evolution.quote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionEvolution;
