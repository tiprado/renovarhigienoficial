import { useEffect, useRef, useState } from "react";

/* ─── Inline SVGs ─── */
const StarIcon14 = () => (
  <svg width={14} height={14} viewBox="0 0 24 24" fill="#F59E0B" aria-hidden="true" className="flex-shrink-0">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const MessageCircleIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="rgba(255,255,255,0.50)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MapPinIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="rgba(255,255,255,0.50)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="10" r="3" stroke="rgba(255,255,255,0.50)" strokeWidth="1.5" />
  </svg>
);

const NavigationIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
    <polygon points="3 11 22 2 13 21 11 13 3 11" stroke="rgba(255,255,255,0.50)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ClockIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
    <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.50)" strokeWidth="1.5" />
    <path d="M12 6v6l4 2" stroke="rgba(255,255,255,0.50)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0">
    <path d="M9 18l6-6-6-6" stroke="#1B72B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
    <circle cx="12" cy="12" r="10" stroke="#86EFAC" strokeWidth="1.5" />
    <path d="M9 12l2 2 4-4" stroke="#86EFAC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─── Data ─── */
const services = [
  "Higienização de sofás e poltronas",
  "Higienização de tapetes e carpetes",
  "Higienização de colchões",
  "Remoção profissional de manchas",
  "Impermeabilização de estofados",
  "Higienização de cadeiras e bancos",
];

const trustItems = [
  "Resultado visível no mesmo dia do serviço",
  "Equipamento profissional de extracção a vapor",
  "Produtos biodegradáveis, seguros para crianças e pets",
  "Atendimento personalizado com o Everton",
  "Satisfação garantida ou voltamos para corrigir",
];

/* ─── Component ─── */
const Footer = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler, { passive: true } as any);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: "#0A2240" }}>
      {/* Top gradient border */}
      <div className="w-full" style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(255,107,90,0.6), rgba(27,114,184,0.6), transparent)" }} aria-hidden="true" />

      {/* Decorative orb */}
      <div
        className="absolute pointer-events-none z-0"
        aria-hidden="true"
        style={{
          bottom: 0, right: 0,
          width: isMobile ? "180px" : "320px",
          height: isMobile ? "180px" : "320px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(27,114,184,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Content */}
      <div className="relative z-[1] pt-14 pb-10 px-6 md:pt-16 md:pb-10 md:px-10 lg:pt-20 lg:pb-12 lg:px-16 max-w-6xl mx-auto">

        {/* 4-column grid */}
        <div className={`grid gap-10 md:grid-cols-2 md:gap-10 lg:grid-cols-4 lg:gap-12 ${isMobile ? "text-center" : ""}`} style={{ alignItems: "start" }}>

          {/* Column 1 — Brand */}
          <div className={`flex flex-col ${isMobile ? "items-center" : "items-start"}`}>
            <div>
              <span className="font-extrabold text-2xl text-white">RENOVAR</span>
              <span className="block text-sm font-light tracking-widest mt-1" style={{ color: "#FF6B5A" }}>Higiene</span>
            </div>
            <p className="text-sm leading-relaxed mt-4" style={{ color: "rgba(255,255,255,0.65)", maxWidth: isMobile ? undefined : "200px" }}>
              Higienização profissional de sofás, tapetes e estofados em Jaraguá do Sul.
            </p>
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 mt-5"
              style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}
            >
              <StarIcon14 />
              <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.80)" }}>4.9 · 47 clientes satisfeitas</span>
            </div>
          </div>

          {/* Column 2 — Contact */}
          <div className={`flex flex-col ${isMobile ? "items-center" : "items-start"}`}>
            <h4 className="text-xs uppercase tracking-widest font-semibold mb-5 lg:mb-6" style={{ color: "#FF6B5A" }}>Contacto</h4>

            <a href="https://wa.me/5547996615473" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 mb-5 group transition-colors duration-200">
              <MessageCircleIcon />
              <div>
                <span className="font-semibold text-sm text-white group-hover:text-[#FF6B5A] transition-colors duration-200 block">WhatsApp</span>
                <span className="text-sm block" style={{ color: "rgba(255,255,255,0.70)" }}>(47) 99661-5473</span>
              </div>
            </a>

            <div className="flex items-start gap-3 mb-5">
              <MapPinIcon />
              <div>
                <span className="font-semibold text-sm text-white block">Jaraguá do Sul, SC</span>
                <span className="text-sm block" style={{ color: "rgba(255,255,255,0.70)" }}>Atendimento em domicílio</span>
              </div>
            </div>

            <div className="flex items-start gap-3 mb-5">
              <NavigationIcon />
              <div>
                <span className="font-semibold text-sm text-white block">Região atendida</span>
                <span className="text-xs leading-relaxed block" style={{ color: "rgba(255,255,255,0.60)" }}>Jaraguá do Sul · Guaramirim · Corupá · Schroeder</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ClockIcon />
              <div>
                <span className="font-semibold text-sm text-white block">Horário de atendimento</span>
                <span className="text-sm block" style={{ color: "rgba(255,255,255,0.70)" }}>Segunda a Sábado · 8h às 18h</span>
              </div>
            </div>
          </div>

          {/* Column 3 — Services */}
          <div className={`flex flex-col ${isMobile ? "items-center" : "items-start"}`}>
            <h4 className="text-xs uppercase tracking-widest font-semibold mb-5 lg:mb-6" style={{ color: "#FF6B5A" }}>Serviços</h4>
            <div className="flex flex-col gap-3">
              {services.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <ChevronRightIcon />
                  <span className="text-sm cursor-default transition-colors duration-200 hover:text-white" style={{ color: "rgba(255,255,255,0.75)" }}>{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4 — Trust & CTA */}
          <div className={`flex flex-col ${isMobile ? "items-center" : "items-start"}`}>
            <h4 className="text-xs uppercase tracking-widest font-semibold mb-5 lg:mb-6" style={{ color: "#FF6B5A" }}>Porquê a Renovar?</h4>
            <div className="flex flex-col gap-4">
              {trustItems.map((t, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircleIcon />
                  <span className="text-sm leading-snug" style={{ color: "rgba(255,255,255,0.78)" }}>{t}</span>
                </div>
              ))}
            </div>
            <a
              href="https://wa.me/5547996615473"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-md transition-opacity duration-200 hover:opacity-90 mt-7 ${isMobile ? "w-full max-w-xs mx-auto justify-center" : "self-center w-auto"}`}
              style={{ backgroundColor: "#FF6B5A", color: "#FFFFFF" }}
            >
              💬 Agendar agora
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 lg:mt-14" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }} />

        {/* Bottom bar — Mobile */}
        <div className="pt-8 pb-2 flex flex-col items-center text-center md:hidden" style={{ gap: "10px" }}>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>© 2025 Renovar Higiene · Jaraguá do Sul, SC</p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>CNPJ XX.XXX.XXX/0001-XX</p>
          <p className="text-xs italic" style={{ color: "rgba(255,255,255,0.20)" }}>Desenvolvido com ♥ para lares mais saudáveis</p>
        </div>

        {/* Bottom bar — Tablet */}
        <div className="hidden md:flex lg:hidden pt-8 pb-2 flex-row items-center justify-between gap-4">
          <p className="text-xs flex-shrink-0" style={{ color: "rgba(255,255,255,0.35)" }}>© 2025 Renovar Higiene · CNPJ XX.XXX.XXX/0001-XX · Jaraguá do Sul, SC</p>
          <p className="text-xs italic text-right flex-shrink-0" style={{ color: "rgba(255,255,255,0.25)" }}>Desenvolvido com ♥ para lares mais saudáveis</p>
        </div>

        {/* Bottom bar — Desktop */}
        <div className="hidden lg:grid pt-8 pb-2 items-center gap-4" style={{ gridTemplateColumns: "1fr auto 1fr" }}>
          <p className="text-xs whitespace-nowrap" style={{ color: "rgba(255,255,255,0.35)" }}>© 2025 Renovar Higiene · CNPJ XX.XXX.XXX/0001-XX · Jaraguá do Sul, SC, Brasil</p>
          <div className="flex items-center justify-center gap-6">
            <span className="text-xs whitespace-nowrap" style={{ color: "rgba(255,255,255,0.30)" }}>✓ Profissionais treinados</span>
            <span className="text-xs whitespace-nowrap" style={{ color: "rgba(255,255,255,0.30)" }}>✓ Produtos certificados</span>
            <span className="text-xs whitespace-nowrap" style={{ color: "rgba(255,255,255,0.30)" }}>✓ Atendimento garantido</span>
          </div>
          <p className="text-xs italic whitespace-nowrap text-right" style={{ color: "rgba(255,255,255,0.25)" }}>Desenvolvido com ♥ para lares mais saudáveis</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
