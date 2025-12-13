"use client";
import React from "react";
import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export const WhyCrews = () => {
    return (
        <section className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-5xl font-bold text-white mb-4"
                    >
                        Why crews?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-zinc-400 text-lg"
                    >
                        Stop paying per seat. Start paying for results.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Chaos Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <SpotlightCard
                            className="relative p-8 rounded-2xl border border-red-500/20 bg-red-500/5 backdrop-blur-sm h-full"
                            spotlightColor="rgba(239, 68, 68, 0.2)"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-20">
                                <X size={100} className="text-red-500" />
                            </div>
                            <h3 className="text-2xl font-semibold text-red-400 mb-4">
                                Subscription Chaos
                            </h3>
                            <p className="text-zinc-400 mb-6">
                                Fragmented tools, multiplying costs. Paying for every new member adds friction to growth.
                            </p>
                            <ul className="space-y-3 text-zinc-500">
                                <li className="flex items-center gap-2">
                                    <X size={16} /> Per-user pricing
                                </li>
                                <li className="flex items-center gap-2">
                                    <X size={16} /> Disconnected workflows
                                </li>
                                <li className="flex items-center gap-2">
                                    <X size={16} /> Hidden costs
                                </li>
                            </ul>
                        </SpotlightCard>
                    </motion.div>

                    {/* Unified Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <SpotlightCard
                            className="relative p-8 rounded-2xl border border-[#7b2dff]/30 bg-[#7b2dff]/5 backdrop-blur-sm shadow-[0_0_50px_-12px_rgba(123,45,255,0.2)] h-full"
                            spotlightColor="rgba(123, 45, 255, 0.25)"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-20">
                                <Check size={100} className="text-[#7b2dff]" />
                            </div>
                            <h3 className="text-2xl font-semibold text-[#7b2dff] mb-4">
                                Unified Mission OS
                            </h3>
                            <p className="text-zinc-300 mb-6">
                                One workspace. One simple price. Add unlimited members to your crew without billing anxiety.
                            </p>
                            <ul className="space-y-3 text-zinc-300">
                                <li className="flex items-center gap-2">
                                    <Check size={16} className="text-[#7b2dff]" /> Flat pricing per crew
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check size={16} className="text-[#7b2dff]" /> Integrated Operations & Intel
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check size={16} className="text-[#7b2dff]" /> Unlimited members
                                </li>
                            </ul>
                        </SpotlightCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
