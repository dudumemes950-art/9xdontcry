import { useData } from "@/context/DataContext";

const SectionConclusion = () => {
  const { data } = useData();

  return (
    <section id="conclusao" className="section-slide">
      <img src={data.conclusion.heroImg} alt="Conclusão" className="absolute inset-0 w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(18,12,6,0.85) 0%, rgba(18,12,6,0.65) 50%, rgba(18,12,6,0.95) 100%)" }} />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">
        <div className="ornament mb-5">
          <span className="gold-text text-sm small-caps font-medium">Considerações Finais</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-serif font-bold cream-text small-caps tracking-wide mb-10">
          Conclusão
        </h2>

        <div className="glass-strong p-8 md:p-10 max-w-3xl mx-auto mb-8">
          <p className="text-base md:text-lg leading-relaxed cream-text opacity-90">
            {data.conclusion.text}
          </p>
        </div>

        <div className="ornament">
          <span className="gold-text text-lg">✦</span>
        </div>
      </div>
    </section>
  );
};

export default SectionConclusion;
