import { useEffect, useState } from "react";

const sections = [
  { id: "intro", label: "Introdução" },
  { id: "historia", label: "História" },
  { id: "evolucao", label: "Evolução" },
  { id: "importancia", label: "Importância" },
  { id: "resgate", label: "Resgate Cultural" },
  { id: "conclusao", label: "Conclusão" },
  { id: "creditos", label: "Créditos" },
];

const NavigationDots = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const container = document.getElementById("scroll-container");
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sections.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) setActive(idx);
          }
        });
      },
      { threshold: 0.5, root: container }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToNext = () => {
    const nextIdx = (active + 1) % sections.length;
    document.getElementById(sections[nextIdx].id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 items-center">
      {sections.map((s, i) => (
        <button
          key={s.id}
          onClick={() => scrollTo(s.id)}
          className="group relative flex items-center justify-end"
          aria-label={s.label}
        >
          <span className="absolute right-5 mr-2 px-3 py-1.5 text-xs glass opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap gold-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            {s.label}
          </span>
          <span className={`nav-dot ${i === active ? "active" : ""}`} />
        </button>
      ))}
      
      <button 
        onClick={scrollToNext}
        className="mt-4 p-2 rounded-full glass border border-[#c8aa78] border-opacity-30 hover:bg-[#c8aa78] hover:bg-opacity-20 transition-all text-[#c8aa78] flex items-center justify-center animate-pulse"
        title="Rolar para a próxima seção"
      >
        <svg className="w-4 h-4 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
        </svg>
      </button>
    </nav>
  );
};

export default NavigationDots;
