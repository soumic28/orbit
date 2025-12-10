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

import { TracingBeam } from "@/components/ui/tracing-beam";

export default function Home() {
  return (
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      <Navbar />
      <TracingBeam className="px-6">
        <Hero />
        <WhyCrews />
        <Teams />
        <OperationsSection />
        <IntelDeckSection />
        <FeatureGrid />
        <Pricing />
        <CTA />
        <Footer />
      </TracingBeam>
    </main>
  );
}
