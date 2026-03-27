import { useData } from "@/context/DataContext";

const SectionImportance = () => {
  const { data } = useData();

  return (
    <section id="importancia" className="section-slide" style={{ background: "hsl(25, 20%, 9%)" }}>
      <div className="glow-orb w-96 h-96 top-1/4 left-1/3" style={{ background: "hsl(40, 50%, 35%)" }} />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <div className="ornament mb-3">
            <span className="gold-text text-sm small-caps font-medium">Impacto Econômico</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold cream-text small-caps tracking-wide">
            Importância
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-6">
          <div className="image-frame">
            <img src={data.importance.commerceImg} alt="Comércio" className="w-full h-full object-cover min-h-[260px]" loading="lazy" width={1200} height={800} />
          </div>
          <div className="glass-strong p-6 md:p-8 flex flex-col justify-center">
            <p className="cream-text opacity-90 leading-relaxed text-lg mb-4">
              {data.importance.description}
            </p>
            <div className="h-px w-20" style={{ background: "linear-gradient(90deg, hsl(40, 55%, 62%), transparent)" }} />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {data.importance.cards.map((card, i) => (
            <div key={i} className="glass-warm p-6 text-center group hover:scale-[1.02] transition-transform duration-300">
              <span className="text-3xl block mb-3 group-hover:scale-110 transition-transform duration-300">{card.icon}</span>
              <h3 className="font-serif text-lg font-semibold gold-text small-caps mb-2">{card.title}</h3>
              <p className="cream-text opacity-70 text-sm leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionImportance;
