import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TracingBeam } from "@/components/ui/tracing-beam";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
            <Navbar />
            <TracingBeam className="px-6">
                <div className="pt-32 pb-16 max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold text-white mb-8">Privacy Policy</h1>
                    <div className="prose prose-invert">
                        <p className="text-zinc-400">Last updated: December 2025</p>
                        <p className="text-zinc-400">Your privacy is important to us...</p>
                        {/* Add full privacy content here */}
                    </div>
                </div>
                <Footer />
            </TracingBeam>
        </main>
    );
}
