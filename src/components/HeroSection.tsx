const benefits = [
"Sofá visivelmente limpo, sem manchas nem odores",
"Ambiente mais saudável, com menos ácaros e alérgenos",
"Serviço de confiança, feito por profissionais no conforto da sua casa"];


const CheckIcon = () =>
<svg
  width="20"
  height="20"
  viewBox="0 0 20 20"
  fill="none"
  aria-hidden="true"
  className="shrink-0">
  
    <path
    d="M16.667 5L7.5 14.167 3.333 10"
    stroke="hsl(var(--accent))"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round" />
  
  </svg>;


const ShieldIcon = () =>
<svg
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  aria-hidden="true"
  className="shrink-0">
  
    <path
    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
    stroke="hsl(var(--primary))"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round" />
  
    <path
    d="M9 12l2 2 4-4"
    stroke="hsl(var(--primary))"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round" />
  
  </svg>;


const HeroSection = () => {
  return (
    <section className="relative min-h-screen pt-14 md:pt-16" style={{ minHeight: "100svh" }}>
      {/* Desktop/Tablet image */}
      <img
        src="/images/desktophero.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover object-center hidden md:block" />

      {/* Mobile image */}
      <img
        src="/images/mobilehero-2.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
        width={390}
        height={844}
        className="absolute inset-0 w-full h-full object-cover block md:hidden"
        style={{ objectPosition: "50% 20%" }} />

      {/* Overlay */}
      <div
        className="absolute inset-0 z-10"
        aria-hidden="true"
        style={{ backgroundColor: "rgba(249, 243, 236, 0.20)" }} />

      {/* Content */}
      <div
        className="relative z-20 flex flex-col min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100vh-4rem)] px-4 md:px-10 lg:px-16 pt-20 pb-8 md:py-20 lg:py-24 text-center md:text-center lg:text-left mx-auto md:max-w-lg lg:max-w-none lg:mx-0 items-center lg:items-start justify-center lg:justify-end gap-0"
      >
        {/* Frosted glass card */}
        <div
          className="w-[calc(100%-2rem)] md:max-w-md lg:max-w-lg mx-auto lg:mx-0 p-6 md:p-8 rounded-2xl lg:rounded-3xl"
          style={{
            background: "rgba(255, 255, 255, 0.52)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            border: "1px solid rgba(255, 255, 255, 0.4)",
            boxShadow: "0 4px 24px rgba(0, 0, 0, 0.08)",
          }}
        >
          {/* Trust Badge */}
          <span
            className="inline-flex items-center gap-2 text-sm font-semibold rounded-full px-4 py-1 mb-4"
            style={{
              background: "rgba(27, 114, 184, 0.10)",
              color: "#1B72B8",
              border: "1px solid rgba(27, 114, 184, 0.20)",
            }}
          >
            <ShieldIcon />
            Serviço profissional em Jaraguá do Sul
          </span>

          {/* Headline */}
          <h1
            className="font-extrabold text-2xl md:text-3xl lg:text-4xl leading-tight mb-3"
            style={{ color: "#0F1D2B" }}
          >
            Seu sofá pode estar limpo… e a sua família mais protegida
          </h1>

          {/* Subheadline */}
          <p
            className="text-sm md:text-base lg:text-lg font-medium leading-relaxed mb-4 max-w-lg mx-auto lg:mx-0"
            style={{ color: "#1F2D3D" }}
          >
            A Renovar Higiene cuida da higienização do seu sofá, tapetes e estofados, para que a sua casa fique mais saudável, cheirosa e aconchegante — sem pesar na sua rotina.
          </p>

          {/* Benefits */}
          <ul className="space-y-2 text-left max-w-xs md:max-w-none mx-auto lg:mx-0 mb-5">
            {benefits.map((b) =>
            <li key={b} className="flex items-start gap-2 text-sm md:text-base font-medium" style={{ color: "#1F2D3D" }}>
                <CheckIcon />
                <span>{b}</span>
              </li>
            )}
          </ul>

          {/* CTA */}
          <a
            href="https://wa.me/5547996615473"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com o Everton no WhatsApp"
            className="inline-flex items-center justify-center gap-2 text-accent-foreground font-semibold rounded-full shadow-lg transition-opacity duration-200 w-full md:w-auto py-4 px-6 md:px-8 text-base md:text-lg bg-[#FF6B5A]">
            💬 Falar com Everton
          </a>

          {/* Microcopy */}
          <p
            className="text-xs md:text-sm mt-2 italic text-center lg:text-left"
            style={{ color: "#4B5563" }}
          >
            Sem compromisso. Pode só tirar dúvidas. Atendimento rápido e atencioso.
          </p>
        </div>
      </div>
    </section>);

};

export default HeroSection;