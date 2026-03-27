import { useData } from "@/context/DataContext";

const SectionCulturalPreservation = () => {
  const { data } = useData();

  return (
    <section id="resgate" className="section-slide" style={{ background: "hsl(25, 18%, 8%)" }}>
      <div className="glow-orb w-80 h-80 bottom-20 left-10" style={{ background: "hsl(30, 45%, 30%)" }} />
      <div className="glow-orb w-72 h-72 top-10 right-20" style={{ background: "hsl(40, 40%, 25%)" }} />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <div className="ornament mb-3">
            <span className="gold-text text-sm small-caps font-medium">Tradição Viva</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold cream-text small-caps tracking-wide">
            Resgate Cultural
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-5">
          {/* Left images */}
          <div className="md:col-span-2 flex flex-col gap-5">
            <div className="image-frame">
              <img src={data.cultural.culturalImg} alt="Igreja histórica" className="w-full h-52 object-cover" loading="lazy" width={1200} height={800} />
            </div>
            <div className="image-frame relative">
              <img src={data.cultural.historyImg} alt="Cruzeiro do Monte" className="w-full h-52 object-cover" loading="lazy" width={1200} height={800} />
              <div className="absolute bottom-0 inset-x-0 p-3" style={{ background: "linear-gradient(transparent, rgba(18,12,6,0.9))" }}>
                <p className="text-xs cream-text text-center italic opacity-80">Cruzeiro do Monte — palco do antigo Carnaval</p>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="md:col-span-3 flex flex-col gap-5">
            <div className="glass-warm p-6 md:p-8 flex-1">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(200,170,120,0.15)", border: "1px solid rgba(200,170,120,0.25)" }}>
                  <span className="text-base">⛪</span>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold gold-text small-caps mb-3">{data.cultural.subtitle}</h3>
                  <p className="cream-text opacity-80 leading-relaxed text-base">
                    {data.cultural.description1}
                  </p>
                </div>
              </div>
              <div className="h-px w-full mb-5" style={{ background: "rgba(200,170,120,0.12)" }} />
              <p className="cream-text opacity-80 leading-relaxed text-base">
                {data.cultural.description2}
              </p>
            </div>

            <div className="glass-quote p-6 text-center">
              <p className="text-base md:text-lg italic font-serif gold-light">
                {data.cultural.quote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionCulturalPreservation;
