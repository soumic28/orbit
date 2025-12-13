import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeatureGrid } from "@/components/FeatureGrid";
import { WhyCrews } from "@/components/WhyCrews";
import { Teams } from "@/components/Teams";
import { OperationsSection } from "@/components/OperationsSection";
import { IntelDeckSection } from "@/components/IntelDeckSection";
import { Pricing } from "@/components/Pricing";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { MissionsSection } from "@/components/MissionsSection";
import { PlanningSection } from "@/components/PlanningSection";

import { TracingBeam } from "@/components/ui/tracing-beam";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export default function Home() {
  return (
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      <Navbar />
      <TracingBeam className="px-6">
        <Hero />
        <ScrollReveal>
          <WhyCrews />
        </ScrollReveal>
        <ScrollReveal>
          <FeatureGrid />
        </ScrollReveal>
        <ScrollReveal>
          <OperationsSection />
        </ScrollReveal>
        <ScrollReveal>
          <IntelDeckSection />
        </ScrollReveal>
        <ScrollReveal>
          <MissionsSection />
        </ScrollReveal>
        <ScrollReveal>
          <PlanningSection />
        </ScrollReveal>
        <ScrollReveal>
          <Pricing />
        </ScrollReveal>
        <ScrollReveal>
          <CTA />
        </ScrollReveal>
        <Footer />
      </TracingBeam>
    </main>
  );
}
