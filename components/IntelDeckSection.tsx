"use client";
import React from "react";
import { motion } from "framer-motion";
import { Check, FileText } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export const IntelDeckSection = () => {
    return (
        <section className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="order-2 lg:order-1 relative"
                >
                    <div className="absolute -inset-4 bg-gradient-to-l from-[#7b2dff]/20 to-blue-500/20 rounded-3xl blur-2xl opacity-50" />
                    <SpotlightCard
                        className="relative rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl overflow-hidden aspect-video shadow-2xl"
                        spotlightColor="rgba(123, 45, 255, 0.25)"
                    >
                        {/* Abstract UI Representation */}
                        <div className="absolute inset-0 bg-grid-white/[0.05]" />
                        <div className="flex h-full">
                            <div className="w-1/4 border-r border-white/10 p-4 space-y-3">
                                <div className="h-4 w-full rounded bg-white/10" />
                                <div className="h-4 w-3/4 rounded bg-white/5" />
                                <div className="h-4 w-5/6 rounded bg-white/5" />
                                <div className="h-4 w-4/5 rounded bg-white/5" />
                            </div>
                            <div className="flex-1 p-6 space-y-4">
                                <div className="h-8 w-1/2 rounded bg-white/10 mb-6" />
                                <div className="space-y-2">
                                    <div className="h-4 w-full rounded bg-white/5" />
                                    <div className="h-4 w-full rounded bg-white/5" />
                                    <div className="h-4 w-2/3 rounded bg-white/5" />
                                </div>
                                <div className="mt-8 p-4 rounded-lg bg-[#7b2dff]/10 border border-[#7b2dff]/20">
                                    <div className="flex items-center gap-2 text-[#7b2dff] text-sm">
                                        <FileText size={16} />
                                        <span>Linked to Operation #128</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SpotlightCard>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="order-1 lg:order-2"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        IntelDeck <br />
                        <span className="text-zinc-500">(Your Crew's Brain)</span>
                    </h2>
                    <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                        Collaborative knowledge base with real-time editing, version history, and seamless integration with Operations.
                        Stop switching between docs and tasks.
                    </p>

                    <ul className="space-y-4 mb-8">
                        {[
                            "Live multiplayer editing",
                            "Link docs directly to tasks",
                            "Slash commands & rich text",
                            "Version history & rollback"
                        ].map((item, index) => (
                            <li key={index} className="flex items-center gap-3 text-zinc-300">
                                <div className="h-6 w-6 rounded-full bg-[#7b2dff]/20 flex items-center justify-center flex-shrink-0">
                                    <Check size={14} className="text-[#7b2dff]" />
                                </div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    );
};
