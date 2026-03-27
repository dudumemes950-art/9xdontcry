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
  const [isPlaying, setIsPlaying] = useState(false);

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

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      // Find current active from DOM actually, or just use state
      setActive((prev) => {
        const next = (prev + 1) % sections.length;
        document.getElementById(sections[next].id)?.scrollIntoView({ behavior: "smooth" });
        return next;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const scrollTo = (id: string) => {
    setIsPlaying(false); // Stop playing if user interacts
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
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
        onClick={() => setIsPlaying(!isPlaying)}
        className="mt-4 p-2 rounded-full glass border border-[#c8aa78] border-opacity-30 hover:bg-[#c8aa78] hover:bg-opacity-20 transition-all text-[#c8aa78] flex items-center justify-center animate-pulse"
        title={isPlaying ? "Pausar apresentação" : "Iniciar apresentação automática"}
      >
        {isPlaying ? (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
        ) : (
          <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        )}
      </button>
    </nav>
  );
};

export default NavigationDots;
