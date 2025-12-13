"use client";
import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const features = [
    "Maximum 10 members included",
    "Unlimited Operations tasks",
    "Unlimited IntelDeck pages",
    "Full Sprint planning suite",
    "Real-time collaboration",
    "Crew roles & permissions",
    "Priority support",
];

export const Pricing = () => {
    return (
        <section className="py-24 px-6 relative">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-5xl font-bold text-white mb-4"
                    >
                        Simple Mission Budget
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-zinc-400 text-lg"
                    >
                        Everything included. One price per crew.
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <SpotlightCard
                        className="relative rounded-3xl border border-[#7b2dff]/30 bg-[#7b2dff]/5 backdrop-blur-sm p-8 md:p-12 overflow-hidden"
                        spotlightColor="rgba(123, 45, 255, 0.25)"
                    >
                        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                            <div className="w-64 h-64 bg-[#7b2dff] rounded-full blur-3xl" />
                        </div>

                        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
                            <div>
                                <h3 className="text-2xl font-semibold text-white mb-2">Pro Crew</h3>
                                <div className="flex items-baseline gap-1 mb-6">
                                    <span className="text-4xl md:text-5xl font-bold text-white">$29</span>
                                    <span className="text-zinc-400">/month</span>
                                </div>
                                <p className="text-zinc-300 mb-8">
                                    The complete operating system for your high-performance team.
                                </p>
                                <div className="flex flex-col gap-4">
                                    <Link
                                        href="/register"
                                        className="h-12 px-8 rounded-full bg-[#7b2dff] text-white font-medium flex items-center justify-center gap-2 hover:bg-[#6b21e8] transition-all shadow-[0_0_20px_-5px_#7b2dff]"
                                    >
                                        Start Pro Trial <ArrowRight size={16} />
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="h-12 px-8 rounded-full bg-white/5 border border-white/10 text-white font-medium flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
                                    >
                                        Or start with a limited Free Crew
                                    </Link>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <div className="h-6 w-6 rounded-full bg-[#7b2dff]/20 flex items-center justify-center flex-shrink-0">
                                            <Check size={14} className="text-[#7b2dff]" />
                                        </div>
                                        <span className="text-zinc-300">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SpotlightCard>
                </motion.div>
            </div>
        </section>
    );
};
