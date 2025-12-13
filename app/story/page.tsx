import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TracingBeam } from "@/components/ui/tracing-beam";

export default function StoryPage() {
    return (
        <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
            <Navbar />
            <TracingBeam className="px-6">
                <div className="pt-32 pb-16 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 text-center">
                        Our Story
                    </h1>
                    <div className="prose prose-invert mx-auto">
                        <p className="text-xl text-zinc-300 leading-relaxed mb-8">
                            We believe in a crew-first approach. Not per user.
                        </p>
                        <p className="text-zinc-400 mb-6">
                            In a world where software costs multiply with every new hire, we saw a broken model.
                            Innovation shouldn't be taxed. Collaboration shouldn't have a paywall.
                        </p>
                        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Scale without fear</h2>
                        <p className="text-zinc-400 mb-6">
                            We built Orbit to be the operating system for mission-driven teams.
                            Whether you're a startup of 5 or a scale-up of 50, your tools should empower you,
                            not drain your resources.
                        </p>
                    </div>
                </div>
                <Footer />
            </TracingBeam>
        </main>
    );
}
