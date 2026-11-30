import { useEffect, useRef, useState } from "react";

/* ─── useInView hook ─── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { setVisible(true); return; }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ─── Animated wrapper ─── */
const aBase: React.CSSProperties = { opacity: 0, willChange: "transform, opacity" };
function AnimatedBlock({ children, visible, delay = 0, from, duration = 500 }: {
  children: React.ReactNode; visible: boolean; delay?: number; from: React.CSSProperties; duration?: number;
}) {
  const style: React.CSSProperties = visible
    ? { opacity: 1, transform: "translate(0,0) scale(1)", transition: `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`, willChange: "transform, opacity" }
    : { ...aBase, ...from };
  return <div style={style}>{children}</div>;
}

/* ─── Inline SVGs ─── */
const CheckCircleSmall = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0">
    <circle cx="12" cy="12" r="10" stroke="#86EFAC" strokeWidth="2" />
    <path d="M9 12l2 2 4-4" stroke="#86EFAC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StarSmall = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="#F59E0B" aria-hidden="true" className="flex-shrink-0">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const ShieldSmall = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#86EFAC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" stroke="#86EFAC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PinSmall = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="10" r="3" stroke="#FF6B5A" strokeWidth="2" />
  </svg>
);

/* ─── Sensory list data ─── */
const sensoryItems = [
  "Sofá limpo, sem manchas e sem odores",
  "Família mais saudável, sem ácaros",
  "Resultado visível no mesmo dia",
];

/* ─── Component ─── */
const FinalCtaSection = () => {
  const section = useInView(0.1);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler, { passive: true } as any);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: "#0D3F6E" }}>
      {/* ── Decorative orbs ── */}
      <div
        className="absolute pointer-events-none z-0"
        aria-hidden="true"
        style={{
          top: "-80px",
          right: "-80px",
          width: isMobile ? "250px" : "400px",
          height: isMobile ? "250px" : "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(27,114,184,0.35) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute pointer-events-none z-0"
        aria-hidden="true"
        style={{
          bottom: "-60px",
          left: "-60px",
          width: isMobile ? "200px" : "300px",
          height: isMobile ? "200px" : "300px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,107,90,0.20) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* ── Content ── */}
      <div ref={section.ref} className="relative z-[1] py-24 px-6 md:py-32 md:px-12 lg:py-40 lg:px-16 max-w-3xl mx-auto flex flex-col items-center text-center">

        {/* Orb fade */}
        <AnimatedBlock visible={section.visible} from={{ opacity: 0 } as any} duration={800}>
          <div />
        </AnimatedBlock>

        {/* Eyebrow + Headline */}
        <AnimatedBlock visible={section.visible} delay={100} from={{ transform: "translateY(28px)" }} duration={700}>
          <p className="text-xs md:text-sm mb-4 md:mb-5 font-semibold uppercase tracking-widest" style={{ color: "#FF6B5A" }}>
            O momento é agora
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-center mx-auto max-w-xs md:max-w-lg lg:max-w-2xl" style={{ color: "#FFFFFF", lineHeight: "1.15" }}>
            O seu sofá pode estar limpo ainda esta semana
          </h2>
          <p className="text-sm md:text-base lg:text-lg mt-6 leading-relaxed mx-auto max-w-xs md:max-w-md lg:max-w-xl" style={{ color: "rgba(255,255,255,0.80)" }}>
            Uma mensagem é tudo o que precisa. Sem formulários, sem visitas desnecessárias, sem stress.
          </p>
        </AnimatedBlock>

        {/* Sensory list */}
        <div className="mt-8 lg:mt-10 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 flex-wrap">
          {sensoryItems.map((item, i) => (
            <AnimatedBlock
              key={i}
              visible={section.visible}
              delay={200 + i * 80}
              from={{ transform: "translateY(16px)" }}
              duration={400}
            >
              <div className="inline-flex items-center gap-2">
                <CheckCircleSmall />
                <span className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.90)" }}>{item}</span>
              </div>
            </AnimatedBlock>
          ))}
        </div>

        {/* CTA Button */}
        <AnimatedBlock visible={section.visible} delay={450} from={{ transform: "scale(0.96)" }} duration={600}>
          <div className="mt-10 lg:mt-12 flex flex-col items-center">
            <a
              href="https://wa.me/5547996615473"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Quero agendar a higienização agora — falar com Everton no WhatsApp"
              className="block w-full max-w-xs md:w-auto text-center py-5 md:px-12 text-base md:text-lg rounded-full font-bold shadow-xl transition-all duration-200 hover:opacity-90 hover:scale-[1.02] mx-auto"
              style={{ backgroundColor: "#FF6B5A", color: "#FFFFFF" }}
            >
              💬 Quero agendar a higienização agora
            </a>
            <p className="text-xs italic mt-3 mx-auto max-w-xs md:max-w-md" style={{ color: "rgba(255,255,255,0.55)" }}>
              Resposta rápida · Sem compromisso · Atendimento em Jaraguá do Sul e região
            </p>
          </div>
        </AnimatedBlock>

        {/* Trust pills */}
        <AnimatedBlock visible={section.visible} delay={600} from={{ transform: "translateY(16px)" }} duration={500}>
          <div className="mt-12 lg:mt-14 inline-flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2" style={{ backgroundColor: "rgba(255,255,255,0.10)" }}>
              <StarSmall />
              <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.85)" }}>4.9 · 47 avaliações</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2" style={{ backgroundColor: "rgba(255,255,255,0.10)" }}>
              <ShieldSmall />
              <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.85)" }}>Resultado garantido</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2" style={{ backgroundColor: "rgba(255,255,255,0.10)" }}>
              <PinSmall />
              <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.85)" }}>Jaraguá do Sul e região</span>
            </div>
          </div>
        </AnimatedBlock>

      </div>
    </section>
  );
};

export default FinalCtaSection;
