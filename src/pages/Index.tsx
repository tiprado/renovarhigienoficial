import { lazy, Suspense } from "react";
import StickyNav from "@/components/StickyNav";
import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";

const HowItWorksSection = lazy(() => import("@/components/HowItWorksSection"));
const TestimonialsSection = lazy(() => import("@/components/TestimonialsSection"));
const WhyRenovarSection = lazy(() => import("@/components/WhyRenovarSection"));
const FaqSection = lazy(() => import("@/components/FaqSection"));
const FooterComponent = lazy(() => import("@/components/Footer"));
const FinalCtaSection = lazy(() => import("@/components/FinalCtaSection"));

const HowItWorksSkeleton = () => (
  <div className="py-20 px-5 md:py-28 md:px-10 lg:py-36 lg:px-16 max-w-5xl mx-auto">
    <div className="flex flex-col items-center gap-3 mb-14">
      <div className="h-4 w-48 bg-gray-200 rounded animate-pulse" />
      <div className="h-8 w-72 bg-gray-200 rounded animate-pulse" />
      <div className="h-4 w-64 bg-gray-200 rounded animate-pulse mt-2" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 lg:gap-10">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gray-200 animate-pulse" />
          <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
          <div className="h-16 w-full bg-gray-200 rounded animate-pulse" />
        </div>
      ))}
    </div>
  </div>
);

const TestimonialsSkeleton = () => (
  <div className="py-20 px-5 md:py-28 md:px-10 lg:py-36 lg:px-16 max-w-6xl mx-auto" style={{ backgroundColor: "#F4F7FB" }}>
    <div className="flex flex-col items-center gap-3 mb-14">
      <div className="h-4 w-48 bg-gray-200 rounded animate-pulse" />
      <div className="h-8 w-72 bg-gray-200 rounded animate-pulse" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-64 bg-gray-200 rounded-2xl animate-pulse" />
      ))}
    </div>
  </div>
);

const WhyRenovarSkeleton = () => (
  <div className="py-20 px-5 md:py-28 md:px-10 lg:py-36 lg:px-16 max-w-5xl mx-auto" style={{ backgroundColor: "#FAFAF5" }}>
    <div className="flex flex-col items-center gap-3 mb-14">
      <div className="h-4 w-48 bg-gray-200 rounded animate-pulse" />
      <div className="h-8 w-72 bg-gray-200 rounded animate-pulse" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
      <div className="h-96 bg-gray-200 rounded-2xl animate-pulse" />
      <div className="h-96 bg-gray-200 rounded-2xl animate-pulse" />
    </div>
  </div>
);

const FaqSkeleton = () => (
  <div className="py-20 px-5 md:py-28 md:px-10 lg:py-36 lg:px-16 max-w-3xl mx-auto">
    <div className="flex flex-col items-center gap-3 mb-14">
      <div className="h-4 w-48 bg-gray-200 rounded animate-pulse" />
      <div className="h-8 w-56 bg-gray-200 rounded animate-pulse" />
    </div>
    <div className="flex flex-col gap-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-14 bg-gray-200 rounded-lg animate-pulse w-full" />
      ))}
    </div>
  </div>
);

const FinalCtaSkeleton = () => (
  <div className="py-24 md:py-32 lg:py-40 px-6 max-w-3xl mx-auto flex justify-center" style={{ backgroundColor: "#0D3F6E" }}>
    <div className="h-80 w-full bg-gray-700 rounded-3xl animate-pulse opacity-30" />
  </div>
);

const Index = () => {
  return (
    <>
      <StickyNav />
      <HeroSection />
      <BenefitsSection />
      <Suspense fallback={<HowItWorksSkeleton />}>
        <HowItWorksSection />
      </Suspense>
      <Suspense fallback={<TestimonialsSkeleton />}>
        <TestimonialsSection />
      </Suspense>
      <Suspense fallback={<WhyRenovarSkeleton />}>
        <WhyRenovarSection />
      </Suspense>
      <Suspense fallback={<FaqSkeleton />}>
        <FaqSection />
      </Suspense>
      <Suspense fallback={<FinalCtaSkeleton />}>
        <FinalCtaSection />
      </Suspense>
      <Suspense fallback={<div className="py-16 animate-pulse" style={{ backgroundColor: "#0A2240" }}><div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">{[...Array(4)].map((_, i) => <div key={i} className="h-48 bg-gray-700 rounded-xl opacity-20" />)}</div></div>}>
        <FooterComponent />
      </Suspense>
    </>
  );
};

export default Index;
