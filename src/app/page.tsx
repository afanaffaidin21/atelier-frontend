import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import Proses, { PROSES_STEPS_HOME } from "@/components/sections/Proses";
import LayananPreview from "@/components/sections/LayananPreview";
import TestimoniSection from "@/components/sections/TestimoniSection";
import CtaSection from "@/components/sections/CtaSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <PortfolioPreview />
      <Proses
        kicker="N° 04 — Proses"
        heading="Cara kami bekerja"
        flowTag="01 → 02 → 03 → 04"
        steps={PROSES_STEPS_HOME}
      />
      <LayananPreview />
      <TestimoniSection />
      <CtaSection />
    </>
  );
}
