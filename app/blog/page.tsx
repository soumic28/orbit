import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TracingBeam } from "@/components/ui/tracing-beam";

export default function BlogPage() {
    return (
        <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
            <Navbar />
            <TracingBeam className="px-6">
                <div className="pt-32 pb-16 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 text-center">
                        Blog
                    </h1>
                    <p className="text-zinc-400 text-lg text-center mb-16">
                        Thoughts on teamwork, productivity, and the future of work.
                    </p>

                    <div className="grid gap-8">
                        {/* Blog Post Placeholder */}
                        <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                            <span className="text-[#7b2dff] text-sm font-medium mb-2 block">Product</span>
                            <h2 className="text-2xl font-bold text-white mb-4">Introducing Orbit: The Operating System for Crews</h2>
                            <p className="text-zinc-400 mb-4">
                                Why we built Orbit, and how it's changing the way teams work together.
                            </p>
                            <span className="text-zinc-500 text-sm">Dec 13, 2025 • 5 min read</span>
                        </div>
                    </div>
                </div>
                <Footer />
            </TracingBeam>
        </main>
    );
}
