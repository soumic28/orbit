import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { Mail, MessageSquare } from "lucide-react";

export default function SupportPage() {
    return (
        <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
            <Navbar />
            <TracingBeam className="px-6">
                <div className="pt-32 pb-16 max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-8">
                        Support
                    </h1>
                    <p className="text-zinc-400 text-lg mb-12">
                        We're here to help. Reach out to us anytime.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                        <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
                            <Mail className="w-12 h-12 text-[#7b2dff] mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-2">Email Us</h3>
                            <p className="text-zinc-400 mb-4">Get a response within 24 hours.</p>
                            <a href="mailto:support@orbit.com" className="text-[#7b2dff] hover:underline">support@orbit.com</a>
                        </div>
                        <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
                            <MessageSquare className="w-12 h-12 text-[#7b2dff] mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-2">Live Chat</h3>
                            <p className="text-zinc-400 mb-4">Available 9am - 5pm EST.</p>
                            <button className="text-[#7b2dff] hover:underline">Start Chat</button>
                        </div>
                    </div>
                </div>
                <Footer />
            </TracingBeam>
        </main>
    );
}
