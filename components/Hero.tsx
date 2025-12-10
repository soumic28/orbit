"use client";
import React from "react";
import { motion } from "framer-motion";
import { BackgroundBeams } from "@/components/ui/background-beams";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Hero3D } from "@/components/ui/hero-3d";

export const Hero = () => {
    return (
        <div className="relative w-full h-screen flex items-center justify-center antialiased overflow-hidden">
            <div className="max-w-7xl mx-auto p-6 grid lg:grid-cols-2 gap-12 items-center relative z-20 w-full">
                <div className="flex flex-col items-start text-left">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-8xl font-bold tracking-tight text-white mb-8"
                    >
                        Your Mission OS. <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
                            Finally.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-zinc-400 max-w-xl mb-10 leading-relaxed"
                    >
                        Crew-based workspace where Operations and IntelDeck work as one.
                        Pay per crew, not per person. Scale without subscription anxiety.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center gap-4"
                    >
                        <Link
                            href="/register"
                            className="h-12 px-8 rounded-full bg-[#7b2dff] text-white font-medium flex items-center gap-2 hover:bg-[#6b21e8] transition-all shadow-[0_0_20px_-5px_#7b2dff]"
                        >
                            Start Your First Crew Free <ArrowRight size={16} />
                        </Link>
                        <Link
                            href="#features"
                            className="h-12 px-8 rounded-full bg-white/5 border border-white/10 text-white font-medium flex items-center gap-2 hover:bg-white/10 transition-colors"
                        >
                            Learn More
                        </Link>
                    </motion.div>
                </div>

                <div className="hidden lg:block h-[800px] w-full relative">
                    <Hero3D />
                </div>
            </div>
            <BackgroundBeams />
        </div>
    );
};
