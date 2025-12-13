import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IntelDeckSection } from "@/components/IntelDeckSection";
import { MissionsSection } from "@/components/MissionsSection";
import { OperationsSection } from "@/components/OperationsSection";
import { PlanningSection } from "@/components/PlanningSection";
import { TracingBeam } from "@/components/ui/tracing-beam";

export default function FeaturesPage() {
    return (
        <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
            <Navbar />
            <TracingBeam className="px-6">
                <div className="pt-32 pb-16 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        Features
                    </h1>
                    <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                        Everything you need to build, ship, and scale.
                    </p>
                </div>
                <IntelDeckSection />
                <MissionsSection />
                <OperationsSection />
                <PlanningSection />
                <Footer />
            </TracingBeam>
        </main>
    );
}
