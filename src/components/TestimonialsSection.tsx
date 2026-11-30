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
const StarIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#F59E0B" aria-hidden="true">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg width={30} height={30} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#1B72B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" stroke="#1B72B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StarLargeIcon = () => (
  <svg width={30} height={30} viewBox="0 0 24 24" fill="#F59E0B" aria-hidden="true">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const MapPinIcon = () => (
  <svg width={30} height={30} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="#FF6B5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="10" r="3" stroke="#FF6B5A" strokeWidth="2" />
  </svg>
);

/* ─── Testimonial data ─── */
const testimonials = [
  {
    quote: "Eu estava desconfiada no começo, achei que ia ser uma bagunça em casa. Mas foi o contrário — os meninos chegaram, fizeram tudo direitinho e saíram sem deixar rastro. O sofá ficou incrível, e o cheiro... meu Deus, parece novo.",
    highlight: "Parece que acabei de comprar o sofá de novo.",
    avatarBg: "#1B72B8", initials: "AM", name: "Ana M.", detail: "Jaraguá do Sul · Higienização de sofá",
  },
  {
    quote: "Minha filha tem rinite e eu vivia preocupada com os ácaros no sofá. Depois da higienização, ela melhorou visivelmente. Não sei explicar direito, mas dá para respirar diferente na sala. Recomendo demais para quem tem criança em casa.",
    highlight: "Dá para respirar diferente na sala.",
    avatarBg: "#FF6B5A", initials: "CM", name: "Carla M.", detail: "Guaramirim · Higienização de sofá e tapete",
  },
  {
    quote: "Entrei em contacto de manhã, o Everton respondeu na hora e já agendamos para a semana seguinte. Foi tudo muito fácil, sem aquela coisa de ficar esperando orçamento, sem complicação. Preço justo e resultado excelente.",
    highlight: "Sem aquela coisa de ficar esperando orçamento.",
    avatarBg: "#10B981", initials: "PL", name: "Patrícia L.", detail: "Jaraguá do Sul · Higienização e impermeabilização",
  },
  {
    quote: "Tinha uma mancha horrível no sofá há meses, já tinha tentado de tudo. Achei que ia ter que comprar um sofá novo. O Everton chegou, olhou e disse que tirava. Tirou mesmo. Fiquei boba. Valeu cada centavo.",
    highlight: "Tirou a mancha que eu achei que era para sempre.",
    avatarBg: "#8B5CF6", initials: "RF", name: "Renata F.", detail: "Corupá · Remoção de manchas e higienização",
  },
  {
    quote: "Recebi visita no fim de semana e todo mundo perguntou se eu tinha comprado sofá novo. Deu tanto orgulho! A Renovar Higiene transformou a sala completamente. Parece outro apartamento.",
    highlight: "Todo mundo perguntou se eu tinha comprado sofá novo.",
    avatarBg: "#F59E0B", initials: "JS", name: "Juliana S.", detail: "Jaraguá do Sul · Higienização completa da sala",
  },
  {
    quote: "Fiz impermeabilização depois da higienização e foi a melhor decisão. Tenho dois filhos pequenos e cachorro — e agora não fico mais em pânico quando derramam algo no sofá. Simplesmente limpo com um pano e acabou.",
    highlight: "Não fico mais em pânico quando derramam algo no sofá.",
    avatarBg: "#EF4444", initials: "MO", name: "Mariana O.", detail: "Schroeder · Higienização + impermeabilização",
  },
];

/* ─── Component ─── */
const TestimonialsSection = () => {
  const header = useInView();
  const rating = useInView();
  const grid = useInView();
  const trust = useInView();

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler, { passive: true } as any);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section style={{ backgroundColor: "#F4F7FB" }}>
      <div className="py-20 px-5 md:py-28 md:px-10 lg:py-36 lg:px-16 max-w-6xl mx-auto">

        {/* ── Header ── */}
        <div ref={header.ref}>
          <AnimatedBlock visible={header.visible} from={{ transform: "translateY(24px)" }} duration={600}>
            <div className="text-center">
              <p className="text-xs md:text-sm mb-3 md:mb-4 font-semibold uppercase tracking-widest" style={{ color: "#FF6B5A" }}>
                Quem já experimentou, aprovou
              </p>
              <h2 className="text-2xl md:text-3xl font-extrabold leading-tight mx-auto max-w-xs md:max-w-lg lg:max-w-2xl mt-2" style={{ color: "#0F1D2B" }}>
                O que as clientes da Renovar Higiene dizem
              </h2>
              <p className="text-sm md:text-base mt-5 leading-relaxed mx-auto max-w-xs md:max-w-md lg:max-w-lg" style={{ color: "#374151" }}>
                Resultados reais, em casas reais, em Jaraguá do Sul e região.
              </p>
            </div>
          </AnimatedBlock>
        </div>

        {/* ── Aggregate rating ── */}
        <div ref={rating.ref} className="mt-7 flex justify-center">
          <AnimatedBlock visible={rating.visible} delay={100} from={{ transform: "scale(0.95)" }} duration={500}>
            <div className="inline-flex items-center justify-center gap-3 flex-wrap">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => <StarIcon key={i} size={20} />)}
              </div>
              <span className="font-bold text-lg" style={{ color: "#0F1D2B" }}>4.9 / 5</span>
              <span className="text-sm ml-1" style={{ color: "#6B7280" }}>(47 avaliações)</span>
            </div>
          </AnimatedBlock>
        </div>

        {/* ── Cards grid ── */}
        <div ref={grid.ref} className="mt-14 md:mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch gap-8 md:gap-10 lg:gap-10">
          {testimonials.map((t, i) => (
            <AnimatedBlock
              key={i}
              visible={grid.visible}
              delay={isMobile ? 0 : i * 80}
              from={{ transform: "translateY(20px)" }}
              duration={500}
            >
              <div
                className="bg-white rounded-2xl p-6 md:p-7 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow duration-200"
                style={{ border: "1px solid #E8EDF2" }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, j) => <StarIcon key={j} size={16} />)}
                </div>

                {/* Quote mark */}
                <span className="block font-extrabold text-5xl leading-none mb-2" style={{ color: "#FF6B5A" }} aria-hidden="true">"</span>

                {/* Quote text */}
                <p className="text-sm md:text-base leading-relaxed flex-1" style={{ color: "#1F2D3D" }}>{t.quote}</p>

                {/* Highlight */}
                <p className="text-sm font-semibold mt-4 italic" style={{ color: "#1B72B8" }}>{t.highlight}</p>

                {/* Divider */}
                <div className="my-5" style={{ height: "1px", backgroundColor: "#F0F4F8" }} />

                {/* Footer */}
                <div className="mt-auto flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm text-white flex-shrink-0"
                    style={{ backgroundColor: t.avatarBg }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "#0F1D2B" }}>{t.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#6B7280" }}>{t.detail}</p>
                  </div>
                </div>
              </div>
            </AnimatedBlock>
          ))}
        </div>

        {/* ── Trust bar ── */}
        <div ref={trust.ref} className="mt-16 md:mt-20 lg:mt-20">
          <AnimatedBlock visible={trust.visible} delay={200} from={{ transform: "translateY(20px)" }} duration={500}>
            <div
              className="bg-white rounded-2xl shadow-sm p-6 md:p-8 flex flex-col items-center gap-8 md:grid md:grid-cols-2 md:items-center md:gap-8 lg:flex lg:flex-row lg:items-center lg:justify-around lg:gap-8"
              style={{ border: "1px solid #E8EDF2" }}
            >
              {/* Item 1 */}
              <div className="flex flex-col items-center text-center gap-1">
                <ShieldCheckIcon />
                <span className="font-extrabold text-2xl mt-2" style={{ color: "#0F1D2B" }}>47+</span>
                <span className="text-xs uppercase tracking-widest mt-1" style={{ color: "#6B7280" }}>clientes atendidas</span>
              </div>

              {/* Divider 1 — desktop only */}
              <div className="hidden lg:block flex-shrink-0" style={{ width: "1px", height: "56px", backgroundColor: "#E8EDF2" }} />

              {/* Item 2 */}
              <div className="flex flex-col items-center text-center gap-1">
                <StarLargeIcon />
                <span className="font-extrabold text-2xl mt-2" style={{ color: "#0F1D2B" }}>4.9</span>
                <span className="text-xs uppercase tracking-widest mt-1" style={{ color: "#6B7280" }}>avaliação média</span>
              </div>

              {/* Divider 2 — desktop only */}
              <div className="hidden lg:block flex-shrink-0" style={{ width: "1px", height: "56px", backgroundColor: "#E8EDF2" }} />

              {/* Item 3 — tablet: centred across 2 cols */}
              <div className="flex flex-col items-center text-center gap-1 md:col-span-2 md:mx-auto lg:col-span-1">
                <MapPinIcon />
                <span className="font-extrabold text-xl mt-2" style={{ color: "#0F1D2B" }}>Jaraguá do Sul</span>
                <span className="text-xs uppercase tracking-widest mt-1" style={{ color: "#6B7280" }}>e região atendida</span>
              </div>
            </div>
          </AnimatedBlock>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
