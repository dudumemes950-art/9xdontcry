import { useData } from "@/context/DataContext";

const SectionHistory = () => {
  const { data } = useData();

  return (
    <section id="historia" className="section-slide" style={{ background: "hsl(25, 20%, 9%)" }}>
      {/* Ambient glow */}
      <div className="glow-orb w-96 h-96 top-10 -left-32" style={{ background: "hsl(40, 55%, 40%)" }} />
      <div className="glow-orb w-72 h-72 bottom-20 right-10" style={{ background: "hsl(30, 40%, 30%)" }} />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <div className="ornament mb-3">
            <span className="gold-text text-sm small-caps font-medium">Linha do Tempo</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold cream-text small-caps tracking-wide">
            História
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Card 1: 40-60 */}
          <div className="glass-warm overflow-hidden flex flex-col">
            <div className="image-frame rounded-none rounded-t-xl">
              <img src={data.history.heroImg} alt="Cruzeiro do Monte" className="w-full h-52 md:h-56 object-cover" loading="lazy" width={1200} height={800} />
            </div>
            <div className="p-6 flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🎭</span>
                <h3 className="font-serif text-lg font-semibold gold-text small-caps">{data.history.card1Title}</h3>
              </div>
              <p className="cream-text opacity-80 leading-relaxed text-base">
                {data.history.card1Text}
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-5">
            {/* Card 2: 70-80 */}
            <div className="glass-warm p-6 flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🎶</span>
                <h3 className="font-serif text-lg font-semibold gold-text small-caps">{data.history.card2Title}</h3>
              </div>
              <p className="cream-text opacity-80 leading-relaxed text-base">
                {data.history.card2Text}
              </p>
            </div>

            {/* Card 3: Tradição */}
            <div className="glass-warm p-6 flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">📜</span>
                <h3 className="font-serif text-lg font-semibold gold-text small-caps">{data.history.card3Title}</h3>
              </div>
              <p className="cream-text opacity-80 leading-relaxed text-base">
                {data.history.card3Text}
              </p>
            </div>

            {/* Timeline bar */}
            <div className="glass p-4 flex items-center gap-2">
              {["40s", "50s", "60s", "70s", "80s"].map((decade, i) => (
                <div key={decade} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full" style={{ background: i < 3 ? "hsl(40, 55%, 62%)" : "rgba(200,170,120,0.25)" }} />
                    <span className="text-xs mt-1 gold-light opacity-80">{decade}</span>
                  </div>
                  {i < 4 && <div className="flex-1 h-px mx-1" style={{ background: "rgba(200,170,120,0.15)" }} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionHistory;
