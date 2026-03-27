import { useData } from "@/context/DataContext";

const SectionCredits = () => {
  const { data } = useData();

  return (
    <section id="creditos" className="section-slide" style={{ background: "hsl(25, 20%, 7%)" }}>
      <div className="glow-orb w-72 h-72 top-1/3 left-1/4" style={{ background: "hsl(40, 45%, 30%)" }} />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="ornament mb-5">
          <span className="gold-text text-sm small-caps font-medium">Ficha Técnica</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-bold cream-text small-caps tracking-wide mb-12">
          Créditos
        </h2>

        <div className="glass-strong p-8 md:p-10 max-w-2xl mx-auto mb-8">
          <div className="space-y-6">
            {/* Escola */}
            <div>
              <p className="text-xs uppercase tracking-widest gold-text mb-1 font-sans font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Escola</p>
              <p className="text-lg font-serif cream-text">{data.credits.school}</p>
            </div>

            <div className="h-px w-24 mx-auto" style={{ background: "rgba(200,170,120,0.2)" }} />

            {/* Disciplina / Professor */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs uppercase tracking-widest gold-text mb-1 font-sans font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Disciplina</p>
                <p className="text-base font-serif cream-text">{data.credits.subject}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest gold-text mb-1 font-sans font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Professor(a)</p>
                <p className="text-base font-serif cream-text">{data.credits.teacher}</p>
              </div>
            </div>

            <div className="h-px w-24 mx-auto" style={{ background: "rgba(200,170,120,0.2)" }} />

            {/* Alunos */}
            <div>
              <p className="text-xs uppercase tracking-widest gold-text mb-3 font-sans font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Alunos</p>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                {data.credits.students.filter(name => name.trim() !== "").map((name, i) => (
                  <p key={i} className="text-base font-serif cream-text opacity-85">{name}</p>
                ))}
              </div>
            </div>

            <div className="h-px w-24 mx-auto" style={{ background: "rgba(200,170,120,0.2)" }} />

            {/* Turma / Ano */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs uppercase tracking-widest gold-text mb-1 font-sans font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Turma</p>
                <p className="text-base font-serif cream-text">{data.credits.class}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest gold-text mb-1 font-sans font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Ano</p>
                <p className="text-base font-serif cream-text">{data.credits.year}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer ornament */}
        <div className="ornament mb-3">
          <span className="gold-text text-base">✦</span>
        </div>
        <p className="text-sm gold-light opacity-50 font-serif italic">Santo Estêvão — Bahia</p>
      </div>
    </section>
  );
};

export default SectionCredits;
