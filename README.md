# renovarhigiene.com.br

Create the full Hero Section of a landing page for Renovar Higiene, using React with Tailwind CSS. Includes a sticky navbar and the hero content. Fully responsive for desktop, tablet and mobile.

---

IMAGE FILES (use exactly these filenames):

- Desktop and tablet hero background (≥ 768px): desktophero.jpg

- Mobile hero background (< 768px): mobilehero-2.jpg

- Logo: renovarlogowebp-1-4.jpg

---

PERFORMANCE — TOP PRIORITY (target: load under 1 second):

- Convert and serve both hero images as .webp (desktophero.webp and mobilehero-2.webp).

- Use lazy={false} and fetchpriority="high" on the hero image — it is the LCP element.

- Preload correct image in <head> via <link rel="preload" as="image"> with media attribute — preload only the image for the current viewport, never both simultaneously.

- Use standard <img> with explicit width and height to prevent layout shift (CLS = 0).

- Background image must use an absolutely positioned <img> tag, NOT CSS background-image.

- Do NOT import any icon library. Use inline SVG only for all icons.

- Load Inter font via preconnect + <link rel="stylesheet"> with display=swap, weights 400/500/700, subset latin.

- No JS animations on initial load. CSS transitions only on button hover.

- Lighthouse Performance score target: above 95 on mobile.

---

PART 1 — STICKY NAVBAR

The navbar must be sticky (position: fixed, top: 0, left: 0, right: 0, z-index: 50) on ALL screen sizes (desktop, tablet and mobile).

NAVBAR BACKGROUND COLOUR:

- Exact same blue as the logo background: #1B72B8.

- On scroll (after 10px), add a subtle shadow: shadow-md + slight darkening to #155F9A via JS class toggle.

- Transition: transition-all duration-300.

NAVBAR HEIGHT:

- Desktop: h-16 (64px).

- Mobile: h-14 (56px).

NAVBAR CONTENT (single row, space-between):

Left side:

- Logo image: renovarlogowebp-1-4.jpg

- Height: h-10 (desktop) / h-8 (mobile).

- object-fit: contain, object-position: left centre.

- alt="Renovar Higiene – Impermeabilização e Higienização"

Right side (desktop only ≥ 768px):

- Single CTA button: "💬 Falar com Everton"

- Link: https://wa.me/5547996615473

- Target: _blank, rel noopener noreferrer

- Style: bg white, text #1B72B8, font-semibold, text-sm, rounded-full, px-5 py-2, hover:bg-opacity-90, transition-opacity duration-200, shadow-sm.

Right side (mobile < 768px):

- Same CTA button but smaller: text-xs, px-4 py-2.

- No hamburger menu — keep it minimal and conversion-focused.

NAVBAR PADDING:

- px-6 (mobile) / px-16 (desktop), flex items-center justify-between.

---

PART 2 — HERO SECTION

Add padding-top to the hero section equal to navbar height (pt-16 desktop / pt-14 mobile) so content is never hidden behind the sticky navbar.

GENERAL STRUCTURE:

- Section min-height: 100vh (desktop) / 100svh (mobile).

- Background: absolutely positioned <img> tag, inset-0, w-full, h-full, object-cover.

  - Desktop/tablet (≥ 768px): src="desktophero.webp", object-position: centre.

  - Mobile (< 768px): src="mobilehero-2.webp", object-position: top centre.

- Overlay div above image: background rgba(249, 243, 236, 0.55), inset-0, z-index 10.

- Content div: z-index 20, relative.

CONTENT LAYOUT:

- Desktop: content left-aligned, max 55% width, px-16 py-24.

- Tablet: content centred, max-w-lg mx-auto, px-10 py-20.

- Mobile: content centred, px-6 py-16, text-centre.

- All text: text-shadow: 0 1px 3px rgba(0,0,0,0.15).

COPY AND ELEMENTS:

1. TRUST BADGE:

   - Inline SVG shield icon + text: "Serviço profissional em Jaraguá do Sul"

   - Style: bg-white/80, text #1B72B8, text-sm, rounded-full, px-4 py-1, inline-flex items-center gap-2, mb-5.

2. HEADLINE (H1):

   - Text: "Seu sofá pode estar limpo… e a sua família mais protegida"

   - Style: font-bold, text-4xl (desktop) / text-3xl (tablet) / text-2xl (mobile), colour #1F2D3D, leading-tight, max-w-xl.

3. SUBHEADLINE:

   - Text: "A Renovar Higiene cuida da higienização do seu sofá, tapetes e estofados, para que a sua casa fique mais saudável, cheirosa e aconchegante — sem pesar na sua rotina."

   - Style: text-lg (desktop) / text-base (mobile), colour #374151, mt-4, max-w-lg.

4. BENEFIT LIST (3 items, inline SVG checkmark #FF6B5A, 20px):

   a. "Sofá visivelmente limpo, sem manchas nem odores"

   b. "Ambiente mais saudável, com menos ácaros e alérgenos"

   c. "Serviço de confiança, feito por profissionais no conforto da sua casa"

   - Each item: flex items-center gap-2, text-base, colour #1F2D3D, mt-2.

5. CTA BUTTON:

   - Text: "💬 Falar com o Everton no WhatsApp"

   - Link: https://wa.me/5547996615473

   - Target: _blank, rel noopener noreferrer

   - aria-label: "Falar com o Everton no WhatsApp"

   - Style: bg #FF6B5A, text white, font-semibold, rounded-full, px-8 py-4, text-lg, mt-8, hover:opacity-90, shadow-lg, transition-opacity duration-200, inline-flex items-center gap-2.

   - Mobile: w-full, text-centre.

6. SAFETY MICROCOPY:

   - Text: "Sem compromisso. Pode só tirar dúvidas. Atendimento rápido e atencioso."

   - Style: text-sm, colour #6B7280, mt-2, italic.

---

COLOUR PALETTE:

- Navbar background: #1B72B8 (same as logo background)

- Navbar shadow on scroll: #155F9A

- Navbar CTA button: bg white, text #1B72B8

- Hero overlay: rgba(249, 243, 236, 0.55)

- Headline: #1F2D3D

- Body text: #374151

- Hero CTA button: #FF6B5A

- Checkmark + trust badge: #FF6B5A (check) / #1B72B8 (badge text)

- Microcopy: #6B7280

---

RESPONSIVENESS SUMMARY:

- Mobile (<768px): mobilehero-2.webp, centred layout, button w-full, navbar compact.

- Tablet (768–1023px): desktophero.webp, centred layout, max-w-lg.

- Desktop (≥1024px): desktophero.webp, left-aligned layout, 55% max width.

---

FINAL NOTES:

- Export navbar as StickyNav.tsx and hero as HeroSection.tsx, or combine as HeroWithNav.tsx.

- No hamburger menu needed — keep single CTA in navbar on all sizes.

- No footer, no other sections in this component.

- All icons inline SVG only — no external icon libraries.

- aria-hidden="true" on background image and overlay.

- Explicitly set width and height on all <img> tags to prevent layout shift.

- Scroll listener for navbar shadow must use passive: true for performance.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://renovarhigiene.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e5ff813d-335b-486e-897d-fa4281d9c518).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
