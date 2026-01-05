"use client";
import React from "react";
import { motion } from "framer-motion";
import { BackgroundBeams } from "@/components/ui/background-beams";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero3D } from "@/components/ui/hero-3d";
import { Spotlight } from "@/components/ui/spotlight";
import { StarsBackground } from "@/components/ui/stars-background";

export const Hero = () => {
    return (
        <div className="relative w-full h-screen flex items-center justify-center antialiased overflow-x-clip">
            <Spotlight
                className="-top-40 left-0 md:left-60 md:-top-20"
                fill="white"
            />
            <StarsBackground className="absolute inset-0 z-0" />
            {/* 3D Background Layer - Absolute and Uncapped */}
            <div className="absolute -top-[25%] right-0 w-full lg:w-[65%] h-[150%] hidden lg:block z-10 pointer-events-none">
                <Hero3D />
            </div>

            <div className="max-w-7xl mx-auto p-6 grid lg:grid-cols-2 gap-12 items-center relative z-20 w-full pointer-events-none">
                <div className="flex flex-col items-start text-left pointer-events-auto">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 font-outfit leading-tight">
                        Your Mission <br />
                        OS. <br />
                        Finally.
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-neutral-300 max-w-lg leading-relaxed">
                        Crew-based workspace where Operations and IntelDeck work as one.
                        Pay per crew, not per person. Scale without subscription anxiety.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <Link href="/signup">
                            <button className="px-8 py-4 rounded-full bg-[#7b2dff] text-white font-bold text-lg hover:bg-[#6a25db] transition-all shadow-[0_0_20px_rgba(123,45,255,0.5)] hover:shadow-[0_0_30px_rgba(123,45,255,0.7)] flex items-center gap-2">
                                Start Your First Crew Free <ArrowRight size={20} />
                            </button>
                        </Link>
                        <button className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-medium text-lg hover:bg-white/10 transition-all backdrop-blur-sm">
                            Learn More
                        </button>
                    </div>
                </div>

                {/* Empty column to maintain grid spacing for text, but 3D is now absolute behind/around it */}
                <div className="hidden lg:block h-[800px] w-full relative pointer-events-none">
                    {/* Placeholder to keep grid layout if needed, or just let it be empty */}
                </div>
            </div>
            <BackgroundBeams />
        </div>
    );
};
