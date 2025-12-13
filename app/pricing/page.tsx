import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Pricing } from "@/components/Pricing";
import { TracingBeam } from "@/components/ui/tracing-beam";

export default function PricingPage() {
    return (
        <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
            <Navbar />
            <TracingBeam className="px-6">
                <div className="pt-32 pb-16 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        Simple, Transparent Pricing
                    </h1>
                    <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                        No per-user fees. No hidden costs. Just one price for your entire crew.
                    </p>
                </div>
                <Pricing />
                <Footer />
            </TracingBeam>
        </main>
    );
}
