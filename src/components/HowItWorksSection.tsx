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

/* ─── Step data ─── */
const steps = [
  {
    number: 1,
    title: "Você entra em contacto",
    description: "Manda uma mensagem para o Everton no WhatsApp. É rápido, sem formulário, sem burocracia.",
    reassurance: "Resposta em minutos durante o horário comercial.",
  },
  {
    number: 2,
    title: "Agendamos no seu horário",
    description: "Escolhe o dia e horário que melhor encaixa na sua rotina. A Renovar Higiene se adapta a você.",
    reassurance: "Sem precisar reorganizar o seu dia.",
  },
  {
    number: 3,
    title: "A equipa vai até a sua casa",
    description: "Profissionais treinados chegam com todo o equipamento necessário. Você não precisa preparar nada.",
    reassurance: "Tudo resolvido no conforto do seu lar.",
  },
  {
    number: 4,
    title: "Sofá limpo, casa renovada",
    description: "No mesmo dia, o resultado já é visível. Sofá seco, sem odores, sem manchas — pronto para usar.",
    reassurance: "Diferença que você vê, sente e cheira.",
  },
];

/* ─── Component ─── */
const HowItWorksSection = () => {
  const header = useInView();
  const stepsRef = useInView();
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
    <section style={{ backgroundColor: "#FFFFFF" }}>
      <div className="py-20 px-5 md:py-28 md:px-10 lg:py-36 lg:px-16 max-w-5xl mx-auto">

        {/* ── Header ── */}
        <div ref={header.ref}>
          <AnimatedBlock visible={header.visible} from={{ transform: "translateY(24px)" }} duration={600}>
            <div className="text-center">
              <p className="text-xs md:text-sm mb-3 md:mb-4 font-semibold uppercase tracking-widest" style={{ color: "#1B72B8" }}>
                Simples, rápido e sem complicação
              </p>
              <h2 className="text-2xl md:text-3xl font-extrabold leading-tight mx-auto max-w-xs md:max-w-lg lg:max-w-2xl mt-2" style={{ color: "#0F1D2B" }}>
                Como funciona a higienização da Renovar Higiene?
              </h2>
              <p className="text-sm md:text-base mt-5 leading-relaxed mx-auto max-w-xs md:max-w-md lg:max-w-xl" style={{ color: "#374151" }}>
                Em poucos passos, o seu sofá fica limpo, o seu lar fica mais saudável — e você não precisa se preocupar com nada.
              </p>
            </div>
          </AnimatedBlock>
        </div>

        {/* ── Steps ── */}
        <div ref={stepsRef.ref} className="mt-14 md:mt-16 lg:mt-20">
          {/* Desktop: 4 cols with connector */}
          <div className="hidden lg:block relative">
            {/* Connector line */}
            <div
              className="absolute z-0"
              style={{
                height: "2px",
                backgroundColor: "#E5E7EB",
                top: "32px",
                left: "12.5%",
                right: "12.5%",
              }}
              aria-hidden="true"
            />
            <div className="grid grid-cols-4 gap-10">
              {steps.map((step, i) => (
                <AnimatedBlock
                  key={i}
                  visible={stepsRef.visible}
                  delay={isMobile ? 0 : i * 100}
                  from={{ transform: "translateY(20px)" }}
                  duration={500}
                >
                  <div className="flex flex-col items-center text-center">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-md relative z-[1]"
                      style={{ backgroundColor: "#1B72B8", color: "#FFFFFF" }}
                    >
                      <span className="font-extrabold text-xl">{step.number}</span>
                    </div>
                    <h3 className="font-bold text-base mb-3" style={{ color: "#0F1D2B" }}>{step.title}</h3>
                    <p className="text-sm leading-relaxed max-w-[200px] mx-auto" style={{ color: "#374151" }}>{step.description}</p>
                    <p className="text-xs mt-3 italic font-medium" style={{ color: "#1B72B8" }}>{step.reassurance}</p>
                  </div>
                </AnimatedBlock>
              ))}
            </div>
          </div>

          {/* Tablet: 2x2 grid */}
          <div className="hidden md:grid lg:hidden grid-cols-2 gap-12">
            {steps.map((step, i) => (
              <AnimatedBlock
                key={i}
                visible={stepsRef.visible}
                delay={i * 100}
                from={{ transform: "translateY(20px)" }}
                duration={500}
              >
                <div className="flex flex-col items-center text-center">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-6 shadow-md"
                    style={{ backgroundColor: "#1B72B8", color: "#FFFFFF" }}
                  >
                    <span className="font-extrabold text-xl">{step.number}</span>
                  </div>
                  <h3 className="font-bold text-base mb-3" style={{ color: "#0F1D2B" }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed max-w-[200px] mx-auto" style={{ color: "#374151" }}>{step.description}</p>
                  <p className="text-xs mt-3 italic font-medium" style={{ color: "#1B72B8" }}>{step.reassurance}</p>
                </div>
              </AnimatedBlock>
            ))}
          </div>

          {/* Mobile: stacked with left border */}
          <div className="flex flex-col gap-10 md:hidden">
            {steps.map((step, i) => (
              <AnimatedBlock
                key={i}
                visible={stepsRef.visible}
                delay={0}
                from={{ transform: "translateY(20px)" }}
                duration={500}
              >
                <div className="flex flex-row items-start gap-5">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-sm"
                    style={{ backgroundColor: "#1B72B8", color: "#FFFFFF" }}
                  >
                    <span className="font-bold text-base">{step.number}</span>
                  </div>
                  <div className="flex flex-col pl-5" style={{ borderLeft: "4px solid #1B72B8" }}>
                    <h3 className="font-bold text-base mb-1.5" style={{ color: "#0F1D2B" }}>{step.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>{step.description}</p>
                    <p className="text-xs mt-2 italic font-medium" style={{ color: "#1B72B8" }}>{step.reassurance}</p>
                  </div>
                </div>
              </AnimatedBlock>
            ))}
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <div ref={cta.ref} className="mt-16 md:mt-20 lg:mt-24">
          <AnimatedBlock visible={cta.visible} delay={150} from={{ transform: "translateY(20px)" }} duration={600}>
            <div
              className="rounded-2xl md:rounded-3xl p-8 md:p-10 lg:p-12 flex flex-col items-center text-center gap-4 md:gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-12 lg:text-left"
              style={{ backgroundColor: "#1B72B8" }}
            >
              <div className="w-full md:max-w-md md:mx-auto lg:mx-0 lg:max-w-sm flex flex-col items-center lg:items-start lg:justify-start">
                <h3 className="text-xl lg:text-2xl font-extrabold leading-snug text-center lg:text-left w-full lg:max-w-sm" style={{ color: "#FFFFFF" }}>
                  Pronto para ter um sofá limpo e uma casa mais saudável?
                </h3>
                <p className="text-sm mt-2 md:mt-3 leading-relaxed text-center lg:text-left w-full md:max-w-sm lg:max-w-sm" style={{ color: "rgba(255,255,255,0.85)" }}>
                  É só mandar uma mensagem. O Everton responde rápido e sem compromisso.
                </p>
              </div>
              <div className="flex flex-col items-center justify-start flex-shrink-0 w-full md:max-w-xs md:mx-auto lg:mx-0 lg:w-auto">
                <a
                  href="https://wa.me/5547996615473"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Falar com o Everton no WhatsApp agora"
                  className="block w-full lg:w-auto text-center py-4 lg:px-10 text-base rounded-full font-bold shadow-lg transition-opacity duration-200 hover:opacity-90 mt-2 md:mt-0"
                  style={{ backgroundColor: "#FFFFFF", color: "#1B72B8" }}
                >
                  💬 Falar com o Everton agora
                </a>
                <p className="text-xs mt-2 italic text-center w-full" style={{ color: "rgba(255,255,255,0.70)" }}>
                  Sem compromisso. Só uma conversa.
                </p>
              </div>
            </div>
          </AnimatedBlock>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
