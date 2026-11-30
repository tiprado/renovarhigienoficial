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

/* ─── Chevron SVG ─── */
const ChevronDown = ({ open }: { open: boolean }) => (
  <svg
    width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true"
    className="flex-shrink-0 transition-transform duration-300"
    style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
  >
    <path d="M6 9l6 6 6-6" stroke="#1B72B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─── FAQ data ─── */
const faqs = [
  {
    q: "O sofá vai ficar húmido por muito tempo depois da limpeza?",
    a: "Não. Utilizamos equipamento profissional de extracção que remove a maior parte da humidade durante o processo. Em condições normais de ventilação, o sofá fica pronto para usar em 2 a 4 horas. Não é como lavar em casa e deixar molhado o dia todo.",
    s: "Você agenda de manhã e usa o sofá à tarde.",
  },
  {
    q: "Já tentei limpar o sofá em casa e a mancha voltou. O que é diferente aqui?",
    a: "Quando a mancha 'volta', é porque o produto caseiro empurrou a sujeira para as fibras mais profundas sem removê-la completamente. Com a extracção profissional, a sujeira é literalmente aspirada para fora do tecido — não apenas deslocada. O resultado é definitivo.",
    s: "A mancha sai. De verdade.",
  },
  {
    q: "Quanto custa a higienização?",
    a: "O valor depende do tamanho do sofá, do tipo de tecido e dos serviços escolhidos (higienização simples, remoção de manchas, impermeabilização). O Everton faz uma avaliação rápida pelo WhatsApp e passa o orçamento sem compromisso. Sem surpresas no dia do serviço.",
    s: "Orçamento claro antes de qualquer decisão.",
  },
  {
    q: "O produto vai danificar o tecido do meu sofá?",
    a: "Não. Antes de iniciar qualquer serviço, avaliamos o tipo de tecido e escolhemos o produto e técnica correctos para aquele material específico. Trabalhamos com sofás de tecido, veludo, linho, microfibra e couro. Cada um tem o tratamento adequado.",
    s: "O seu sofá está em boas mãos.",
  },
  {
    q: "Tenho crianças e pet em casa. Os produtos são seguros?",
    a: "Sim. Utilizamos produtos biodegradáveis, sem compostos tóxicos, seguros para crianças e animais de estimação. Após a secagem completa (2 a 4 horas), o sofá é totalmente seguro para toda a família.",
    s: "Limpo, seguro e pronto para todos em casa.",
  },
  {
    q: "Preciso tirar as almofadas e preparar alguma coisa antes?",
    a: "Não precisa de preparar nada. A equipa chega com todo o equipamento necessário e trata de tudo. Se quiser retirar objectos decorativos da área por precaução, é bem-vindo — mas não é obrigatório.",
    s: "Você não precisa fazer nada. É mesmo assim.",
  },
  {
    q: "Vale a pena fazer impermeabilização depois da higienização?",
    a: "Muito. A impermeabilização cria uma barreira protectora nas fibras do tecido que repele líquidos e dificulta a fixação de manchas. Para quem tem crianças, pets ou simplesmente quer proteger o investimento, é uma decisão que faz toda a diferença no dia-a-dia.",
    s: "Derramou alguma coisa? Limpa com um pano e acabou.",
  },
  {
    q: "E se eu não ficar satisfeita com o resultado?",
    a: "O Everton só fecha o serviço quando você está satisfeita com o resultado. Antes de ir embora, avaliamos juntos o trabalho feito. O objectivo é que você olhe para o sofá e diga: 'ficou exactamente como eu queria.'",
    s: "A sua satisfação é o critério de conclusão do serviço.",
  },
];

/* ─── Component ─── */
const FaqSection = () => {
  const header = useInView();
  const list = useInView();
  const cta = useInView();

  const [openIndex, setOpenIndex] = useState(0);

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
      <div className="py-20 px-5 md:py-28 md:px-10 lg:py-36 lg:px-16 max-w-3xl mx-auto">

        {/* ── Header ── */}
        <div ref={header.ref}>
          <AnimatedBlock visible={header.visible} from={{ transform: "translateY(24px)" }} duration={600}>
            <div className="text-center">
              <p className="text-xs md:text-sm mb-3 md:mb-4 font-semibold uppercase tracking-widest" style={{ color: "#1B72B8" }}>
                Respostas honestas para dúvidas reais
              </p>
              <h2 className="text-2xl md:text-3xl font-extrabold leading-tight text-center mx-auto mt-2" style={{ color: "#0F1D2B" }}>
                Perguntas frequentes
              </h2>
              <p className="text-sm md:text-base mt-4 leading-relaxed mx-auto max-w-xs md:max-w-lg" style={{ color: "#374151" }}>
                Se ainda tem alguma dúvida, é muito provável que a resposta esteja aqui.
              </p>
            </div>
          </AnimatedBlock>
        </div>

        {/* ── Accordion ── */}
        <div ref={list.ref} className="mt-14 md:mt-16 lg:mt-20">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <AnimatedBlock
                key={i}
                visible={list.visible}
                delay={isMobile ? 0 : i * 60}
                from={{ transform: "translateY(16px)" }}
                duration={400}
              >
                <div style={{ borderTop: i === 0 ? "1px solid #E8EDF2" : undefined, borderBottom: "1px solid #E8EDF2" }}>
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between py-5 md:py-6 cursor-pointer text-left transition-colors duration-200 group"
                    aria-expanded={isOpen}
                  >
                    <span
                      className="font-semibold text-sm md:text-base flex-1 pr-4 transition-colors duration-200"
                      style={{ color: isOpen ? "#1B72B8" : "#0F1D2B" }}
                    >
                      {faq.q}
                    </span>
                    <ChevronDown open={isOpen} />
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-300 ease-in-out"
                    style={{ maxHeight: isOpen ? "500px" : "0px" }}
                  >
                    <div className="pb-5 md:pb-6">
                      <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>{faq.a}</p>
                      <p className="text-sm mt-3 italic font-medium" style={{ color: "#1B72B8" }}>{faq.s}</p>
                    </div>
                  </div>
                </div>
              </AnimatedBlock>
            );
          })}
        </div>

        {/* ── Bottom CTA ── */}
        <div ref={cta.ref} className="mt-16 md:mt-20 lg:mt-24">
          <AnimatedBlock visible={cta.visible} delay={200} from={{ transform: "translateY(20px)" }} duration={600}>
            <div
              className="rounded-3xl p-8 md:p-10 lg:p-12 flex flex-col items-center text-center gap-5 max-w-2xl mx-auto"
              style={{ background: "linear-gradient(135deg, #1B72B8 0%, #1558A0 100%)" }}
            >
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: "rgba(255,255,255,0.75)" }}>
                  A última dúvida já foi respondida
                </p>
                <h3 className="text-xl md:text-2xl font-extrabold leading-snug mx-auto max-w-xs md:max-w-md lg:max-w-lg" style={{ color: "#FFFFFF" }}>
                  Pronta para ter um sofá limpo e uma casa mais saudável?
                </h3>
                <p className="text-sm mt-3 leading-relaxed mx-auto max-w-xs md:max-w-md" style={{ color: "rgba(255,255,255,0.85)" }}>
                  É só uma mensagem. O Everton responde rápido, passa o orçamento e agenda no seu horário.
                </p>
              </div>
              <a
                href="https://wa.me/5547996615473"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar com o Everton agora no WhatsApp"
                className="block w-full max-w-xs md:w-auto text-center py-4 md:px-10 text-base rounded-full font-bold shadow-lg transition-opacity duration-200 hover:opacity-90 mt-5 mx-auto"
                style={{ backgroundColor: "#FFFFFF", color: "#1B72B8" }}
              >
                💬 Falar com o Everton agora
              </a>
              <p className="text-xs italic mx-auto" style={{ color: "rgba(255,255,255,0.65)" }}>
                Sem compromisso. Só uma conversa rápida.
              </p>
            </div>
          </AnimatedBlock>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
