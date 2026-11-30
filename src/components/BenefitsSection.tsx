import { useEffect, useRef, useState, useCallback } from "react";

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

/* ─── Inline SVG Icons ─── */
const SparkleIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2l2.09 6.26L20 10l-5.91 1.74L12 18l-2.09-6.26L4 10l5.91-1.74L12 2z" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19 15l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" stroke="#FF6B5A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LeafIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 22c-4-4-8-7.5-8-12C4 5.5 7.5 2 12 2c4.5 0 8 3.5 8 8 0 4.5-4 8-8 12z" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 22V10" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" />
    <path d="M8 14c2-2 4-3 4-4" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" />
    <path d="M16 12c-2-1-3-2-4-2" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ShieldHeartIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 16c-1.5-1.5-3-2.5-3-4a2 2 0 0 1 3-1.7A2 2 0 0 1 15 12c0 1.5-1.5 2.5-3 4z" stroke="#FF6B5A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ClockIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="10" stroke="#FF6B5A" strokeWidth="2" />
    <path d="M12 6v6l4 2" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HouseIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10.5z" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 21V14h6v7" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SofaIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 11a1 1 0 0 0-1 1v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a1 1 0 0 0-1-1H3z" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5 16v2M19 16v2" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* ─── Card data ─── */
const cards = [
  { Icon: SparkleIcon, title: "Sofá como novo", description: "A higienização profissional remove sujeira profunda, manchas e resíduos invisíveis, devolvendo a aparência e a sensação de sofá novo.", sensory: "Como se você tivesse acabado de comprar o sofá." },
  { Icon: LeafIcon, title: "Cheiro de limpeza de verdade", description: "Sem aquele cheiro de pet, criança ou mofo que persiste mesmo depois de limpar. O ambiente fica realmente fresco e agradável.", sensory: "Aquele cheiro que faz a visita perguntar: que produto é esse?" },
  { Icon: ShieldHeartIcon, title: "Mais saúde para a família", description: "A higienização ajuda a reduzir a presença de ácaros, fungos e alérgenos nas fibras do tecido, beneficiando especialmente crianças e pets.", sensory: "Respirar melhor começa no sofá da sala." },
  { Icon: ClockIcon, title: "Seu tempo de volta", description: "Chega de tentar limpar sofá em casa com produtos que não funcionam. A Renovar Higiene resolve tudo para você, sem trabalho e sem stress.", sensory: "Use esse tempo para o que realmente importa." },
  { Icon: HouseIcon, title: "Casa que você tem orgulho de mostrar", description: "Sofá limpo, tapete sem manchas. Receba visitas sem aquela preocupação de última hora com o estado dos estofados.", sensory: "Aquela sensação de casa pronta para receber." },
  { Icon: SofaIcon, title: "Sofá que dura muito mais", description: "A higienização regular e a impermeabilização protegem o tecido contra desgaste, manchas futuras e deterioração, prolongando a vida útil dos seus estofados.", sensory: "Cuidar é mais barato do que repor." },
];

/* ─── Animated wrapper ─── */
const aBase: React.CSSProperties = { opacity: 0, willChange: "transform, opacity" };

function AnimatedBlock({
  children,
  visible,
  delay = 0,
  from,
  duration = 500,
}: {
  children: React.ReactNode;
  visible: boolean;
  delay?: number;
  from: React.CSSProperties;
  duration?: number;
}) {
  const style: React.CSSProperties = visible
    ? { opacity: 1, transform: "translate(0,0)", transition: `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`, willChange: "transform, opacity" }
    : { ...aBase, ...from };
  return <div style={style}>{children}</div>;
}

/* ─── Component ─── */
const BenefitsSection = () => {
  const header = useInView();
  const grid = useInView();
  const baLeft = useInView();
  const baRight = useInView();

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler, { passive: true } as any);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const glowStyle: React.CSSProperties = {
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(27,114,184,0.18) 0%, rgba(27,114,184,0.06) 50%, transparent 70%)",
    pointerEvents: "none",
    animation: "glowPulse 3s ease-in-out infinite",
  };

  return (
    <section style={{ backgroundColor: "#FAFAF5" }}>
      <style>{`
        @keyframes glowPulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .glow-orb { animation: none !important; }
        }
      `}</style>
      <div className="py-20 px-5 md:py-24 md:px-10 lg:py-32 lg:px-16 max-w-6xl mx-auto">

        {/* ── Header ── */}
        <div ref={header.ref}>
          <AnimatedBlock visible={header.visible} from={{ transform: "translateY(24px)" }} duration={600}>
            <div className="text-center">
              <p className="text-xs md:text-sm mb-2 md:mb-3 font-semibold uppercase tracking-widest" style={{ color: "#FF6B5A" }}>
                Para você e para quem você ama
              </p>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight mx-auto max-w-xs md:max-w-lg lg:max-w-2xl" style={{ color: "#0F1D2B" }}>
                Imagine entrar na sala e sentir o cheiro de casa limpa
              </h2>
              <p className="text-sm md:text-base mt-4 leading-relaxed mx-auto max-w-xs md:max-w-md lg:max-w-xl" style={{ color: "#374151" }}>
                Sofá renovado, tapete fresco, família confortável. Esse é o resultado que a Renovar Higiene entrega na sua casa.
              </p>
            </div>
          </AnimatedBlock>
        </div>

        {/* ── Grid with glow orbs ── */}
        <div className="relative mt-12 md:mt-14 lg:mt-16 mb-8 md:mb-0">
          {/* Glow orb between row 1 and row 2 */}
          <div
            className="glow-orb absolute left-1/2 -translate-x-1/2 z-0"
            aria-hidden="true"
            style={{
              ...glowStyle,
              width: "100px", height: "100px",
              filter: "blur(16px)",
              top: "calc(50% - 50px)",
            }}
          />
          <div
            className="glow-orb absolute left-1/2 -translate-x-1/2 z-0 hidden md:block"
            aria-hidden="true"
            style={{
              ...glowStyle,
              width: "120px", height: "120px",
              filter: "blur(16px)",
              top: "calc(50% - 60px)",
            }}
          />
          <div
            className="glow-orb absolute left-1/2 -translate-x-1/2 z-0 hidden lg:block"
            aria-hidden="true"
            style={{
              ...glowStyle,
              width: "180px", height: "180px",
              filter: "blur(24px)",
              top: "calc(50% - 90px)",
            }}
          />

          <div ref={grid.ref} className="relative z-[1] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch gap-8 md:gap-10 lg:gap-12">
            {cards.map((card, i) => (
              <AnimatedBlock
                key={i}
                visible={grid.visible}
                delay={isMobile ? 0 : i * 80}
                from={{ transform: "translateY(20px)" }}
                duration={500}
              >
                <div
                  className="bg-white p-5 md:p-6 rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 h-full flex flex-col"
                  style={{ border: "1px solid #F0F0F0" }}
                >
                  <div className="rounded-lg md:rounded-xl p-2.5 md:p-3 w-fit mb-3 md:mb-4" style={{ backgroundColor: "#FFF3F1" }}>
                    <span className="md:hidden"><card.Icon size={24} /></span>
                    <span className="hidden md:inline-flex"><card.Icon size={28} /></span>
                  </div>
                  <h3 className="text-base md:text-lg font-bold mb-1.5 md:mb-2" style={{ color: "#0F1D2B" }}>{card.title}</h3>
                  <p className="text-xs md:text-sm leading-relaxed" style={{ color: "#374151" }}>{card.description}</p>
                  <p className="text-xs mt-auto pt-3 italic font-medium" style={{ color: "#FF6B5A" }}>{card.sensory}</p>
                </div>
              </AnimatedBlock>
            ))}
          </div>
        </div>

        {/* Glow orb between grid and Before/After */}
        <div className="relative flex justify-center" aria-hidden="true">
          <div
            className="glow-orb z-0"
            style={{
              ...glowStyle,
              width: "80px", height: "80px",
              filter: "blur(12px)",
            }}
          />
          <div
            className="glow-orb z-0 hidden md:block absolute"
            style={{
              ...glowStyle,
              width: "96px", height: "96px",
              filter: "blur(14px)",
            }}
          />
          <div
            className="glow-orb z-0 hidden lg:block absolute"
            style={{
              ...glowStyle,
              width: "144px", height: "144px",
              filter: "blur(20px)",
            }}
          />
        </div>

        {/* ── Before / After ── */}
        <div
          className="mt-12 md:mt-16 lg:mt-20 rounded-2xl lg:rounded-3xl p-6 md:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10"
          style={{ background: "linear-gradient(to right, #F9F3EC, #FFF7FA)" }}
        >
          {/* Left */}
          <div ref={baLeft.ref} className="text-left lg:max-w-sm lg:flex-shrink-0">
            <AnimatedBlock
              visible={baLeft.visible}
              from={isMobile ? { transform: "translateY(20px)" } : { transform: "translateX(-24px)" }}
              duration={600}
            >
              <p className="text-xs uppercase font-semibold tracking-widest mb-2" style={{ color: "#FF6B5A" }}>A diferença é visível</p>
              <p className="text-lg md:text-xl font-bold leading-snug" style={{ color: "#0F1D2B" }}>
                Antes: sofá com manchas, odores e desgaste. Depois: tecido renovado, limpo e protegido.
              </p>
              <p className="text-sm mt-3 leading-relaxed" style={{ color: "#374151" }}>
                A higienização profissional faz uma diferença que você vê, sente e cheira no mesmo dia do serviço.
              </p>
            </AnimatedBlock>
          </div>

          {/* Right CTA */}
          <div ref={baRight.ref} className="flex flex-col items-center lg:items-start lg:flex-shrink-0">
            <AnimatedBlock
              visible={baRight.visible}
              delay={isMobile ? 0 : 150}
              from={isMobile ? { transform: "translateY(20px)" } : { transform: "translateX(24px)" }}
              duration={600}
            >
              <a
                href="https://wa.me/5547996615473"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Quero esse resultado — falar com Everton no WhatsApp"
                className="block w-full lg:w-auto text-center py-4 px-8 text-sm md:text-base rounded-full font-semibold shadow-md transition-opacity duration-200 hover:opacity-90"
                style={{ backgroundColor: "#FF6B5A", color: "#FFFFFF" }}
              >
                💬 Quero esse resultado — falar com Everton
              </a>
              <p className="text-xs mt-2 italic text-center" style={{ color: "#6B7280" }}>Atendimento rápido pelo WhatsApp.</p>
            </AnimatedBlock>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
