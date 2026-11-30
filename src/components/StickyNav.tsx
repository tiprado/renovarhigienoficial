import { useEffect, useState } from "react";

const StickyNav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-14 md:h-16 flex items-center justify-between px-6 md:px-16 transition-all duration-300 ${
        scrolled ? "bg-navbar-scroll shadow-md" : "bg-navbar"
      }`}
    >
      <img
        src="/images/renovarlogowebp-1-4.jpg"
        alt="Renovar Higiene – Impermeabilização e Higienização"
        className="h-8 md:h-10 object-contain object-left"
        width={160}
        height={40}
      />
      <a
        href="https://wa.me/5547996615473"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-background text-primary font-semibold text-xs md:text-sm rounded-full px-4 md:px-5 py-2 shadow-sm hover:opacity-90 transition-opacity duration-200"
      >
        💬 Falar com Everton
      </a>
    </nav>
  );
};

export default StickyNav;
