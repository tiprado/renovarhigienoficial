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
    ? { opacity: 1, transform: "translate(0,0)", transition: `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`, willChange: "transform, opacity" }
    : { ...aBase, ...from };
  return <div style={style}>{children}</div>;
}

/* ─── Inline SVGs ─── */
const XCircleIcon = () => (
  <svg width={28} height={28} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="10" stroke="#EF4444" strokeWidth="2" />
    <path d="M15 9l-6 6M9 9l6 6" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width={28} height={28} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="10" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M9 12l2 2 4-4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const XMarkSmall = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
    <path d="M18 6L6 18M6 6l12 12" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const CheckSmall = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
    <path d="M20 6L9 17l-5-5" stroke="#86EFAC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─── Data ─── */
const diyPoints = [
  "Produto caseiro limpa a superfície, mas não remove ácaros e fungos das fibras profundas.",
  "O sofá fica húmido horas ou dias, criando ambiente ideal para mofo e odores.",
  "Manchas voltam depois que o tecido seca — ou ficam para sempre.",
  "Cheiro de pet e criança persiste mesmo depois de limpar várias vezes.",
  "Risco de danificar o tecido com produtos errados ou esfregação agressiva.",
  "Tempo e energia gastos sem garantia de resultado.",
];

const proPoints = [
  "Equipamento profissional de extracção a vapor remove sujeira, ácaros e fungos das fibras profundas.",
  "Sofá seco em horas, sem risco de mofo — processo controlado do início ao fim.",
  "Manchas removidas com produtos especializados. O tecido volta a parecer novo.",
  "Eliminação de odores de pet, criança e humidade de forma definitiva, não temporária.",
  "Profissionais treinados que conhecem cada tipo de tecido — zero risco de dano.",
  "Resultado visível no mesmo dia. Você vê, sente e cheira a diferença.",
];

/* ─── Component ─── */
const WhyRenovarSection = () => {
  const header = useInView();
  const cols = useInView();
  const cta = useInView();

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler, { passive: true } as any);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section style={{ backgroundColor: "#FAFAF5" }}>
      <div className="py-20 px-5 md:py-28 md:px-10 lg:py-36 lg:px-16 max-w-5xl mx-auto">

        {/* ── Header ── */}
        <div ref={header.ref}>
          <AnimatedBlock visible={header.visible} from={{ transform: "translateY(24px)" }} duration={600}>
            <div className="text-center">
              <p className="text-xs md:text-sm mb-3 md:mb-4 font-semibold uppercase tracking-widest" style={{ color: "#FF6B5A" }}>
                A diferença que você não estava a ver
              </p>
              <h2 className="text-2xl md:text-3xl font-extrabold leading-tight mx-auto max-w-xs md:max-w-lg lg:max-w-2xl mt-2" style={{ color: "#0F1D2B" }}>
                Por que limpar em casa não resolve — e o que a Renovar Higiene faz diferente
              </h2>
              <p className="text-sm md:text-base mt-5 leading-relaxed mx-auto max-w-xs md:max-w-md lg:max-w-xl" style={{ color: "#374151" }}>
                Não é falta de esforço. É que o sofá precisa de equipamento e produto profissional para ficar realmente limpo.
              </p>
            </div>
          </AnimatedBlock>
        </div>

        {/* ── Comparison columns ── */}
        <div ref={cols.ref} className="mt-14 md:mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-8 lg:gap-10 items-stretch">

          {/* DIY Column */}
          <AnimatedBlock
            visible={cols.visible}
            delay={100}
            from={isMobile ? { transform: "translateY(20px)" } : { transform: "translateX(-24px)" }}
            duration={600}
          >
            <div
              className="bg-white rounded-2xl p-6 md:p-7 flex flex-col h-full"
              style={{ border: "2px solid #FEE2E2" }}
            >
              <div className="mb-3"><XCircleIcon /></div>
              <p className="text-xs uppercase tracking-widest font-semibold mb-1" style={{ color: "#EF4444" }}>Tentativa caseira</p>
              <h3 className="font-bold text-lg mb-5" style={{ color: "#0F1D2B" }}>O que acontece quando você tenta sozinha</h3>

              <div className="flex flex-col gap-4">
                {diyPoints.map((text, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <XMarkSmall />
                    <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>{text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-5" style={{ borderTop: "1px solid #FEE2E2" }}>
                <p className="text-sm font-semibold italic" style={{ color: "#EF4444" }}>
                  Resultado: frustração, dinheiro desperdiçado e sofá ainda sujo.
                </p>
              </div>
            </div>
          </AnimatedBlock>

          {/* Professional Column */}
          <AnimatedBlock
            visible={cols.visible}
            delay={200}
            from={isMobile ? { transform: "translateY(20px)" } : { transform: "translateX(24px)" }}
            duration={600}
          >
            <div
              className="rounded-2xl p-6 md:p-7 flex flex-col h-full relative overflow-visible"
              style={{ backgroundColor: "#1B72B8", border: "2px solid #1B72B8" }}
            >
              {/* Badge */}
              <div
                className="absolute shadow-md"
                style={{
                  top: "-12px",
                  right: "16px",
                  backgroundColor: "#FF6B5A",
                  color: "#FFFFFF",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  padding: "4px 12px",
                  borderRadius: "9999px",
                }}
              >
                ✓ Resultado garantido
              </div>

              <div className="mb-3"><CheckCircleIcon /></div>
              <p className="text-xs uppercase tracking-widest font-semibold mb-1" style={{ color: "rgba(255,255,255,0.75)" }}>Renovar Higiene</p>
              <h3 className="font-bold text-lg mb-5" style={{ color: "#FFFFFF" }}>O que acontece com higienização profissional</h3>

              <div className="flex flex-col gap-4">
                {proPoints.map((text, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckSmall />
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.92)" }}>{text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-5" style={{ borderTop: "1px solid rgba(255,255,255,0.20)" }}>
                <p className="text-sm font-semibold italic" style={{ color: "#FFFFFF" }}>
                  Resultado: casa mais saudável, sofá como novo, família mais confortável.
                </p>
              </div>
            </div>
          </AnimatedBlock>
        </div>

        {/* ── Bottom CTA ── */}
        <div ref={cta.ref} className="mt-16 md:mt-20 lg:mt-24">
          <AnimatedBlock visible={cta.visible} delay={150} from={{ transform: "translateY(20px)" }} duration={600}>
            <div
              className="bg-white rounded-3xl shadow-sm p-8 md:p-10 lg:p-12 flex flex-col items-center text-center gap-6 max-w-2xl mx-auto"
              style={{ border: "2px solid #E8EDF2" }}
            >
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: "#FF6B5A" }}>
                  Chega de tentativas que não funcionam
                </p>
                <h3 className="text-xl md:text-2xl font-extrabold leading-snug mx-auto max-w-xs md:max-w-lg" style={{ color: "#0F1D2B" }}>
                  Deixa o Everton cuidar do seu sofá — do jeito certo
                </h3>
                <p className="text-sm mt-3 leading-relaxed mx-auto max-w-xs md:max-w-md" style={{ color: "#374151" }}>
                  Uma conversa no WhatsApp é tudo o que precisa para agendar. Sem formulários, sem burocracia, sem compromisso.
                </p>
              </div>
              <a
                href="https://wa.me/5547996615473"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Quero um sofá limpo de verdade — falar com Everton no WhatsApp"
                className="block w-full max-w-xs md:w-auto text-center py-4 md:px-10 text-base rounded-full font-bold shadow-md transition-opacity duration-200 hover:opacity-90 mt-5 mx-auto"
                style={{ backgroundColor: "#FF6B5A", color: "#FFFFFF" }}
              >
                💬 Quero um sofá limpo de verdade
              </a>
              <p className="text-xs italic mx-auto" style={{ color: "#6B7280" }}>
                Atendimento rápido. Resultado no mesmo dia.
              </p>
            </div>
          </AnimatedBlock>
        </div>
      </div>
    </section>
  );
};

export default WhyRenovarSection;
