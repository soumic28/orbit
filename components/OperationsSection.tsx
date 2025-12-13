"use client";
import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export const OperationsSection = () => {
    return (
        <section className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Operations <br />
                        <span className="text-zinc-500">(Your TaskManager)</span>
                    </h2>
                    <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                        Kanban, Table, and Sprint views. Visual planning with real-time updates across your entire crew.
                        Manage 1,000+ tasks without the clutter.
                    </p>

                    <ul className="space-y-4 mb-8">
                        {[
                            "Real-time state synchronization",
                            "Sprint planning & backlog management",
                            "Customizable views (Kanban, List, Table)",
                            "Automated workflows"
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

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative"
                >
                    <div className="absolute -inset-4 bg-gradient-to-r from-[#7b2dff]/20 to-purple-500/20 rounded-3xl blur-2xl opacity-50" />
                    <SpotlightCard
                        className="relative rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl overflow-hidden aspect-video shadow-2xl"
                        spotlightColor="rgba(123, 45, 255, 0.25)"
                    >
                        {/* Abstract UI Representation */}
                        <div className="absolute inset-0 bg-grid-white/[0.05]" />
                        <div className="p-6">
                            <div className="flex gap-4 mb-6">
                                <div className="w-1/4 h-32 rounded-lg bg-white/5 border border-white/5" />
                                <div className="w-1/4 h-32 rounded-lg bg-white/5 border border-white/5" />
                                <div className="w-1/4 h-32 rounded-lg bg-white/5 border border-white/5" />
                                <div className="w-1/4 h-32 rounded-lg bg-white/5 border border-white/5" />
                            </div>
                            <div className="space-y-3">
                                <div className="h-8 w-3/4 rounded bg-white/5" />
                                <div className="h-4 w-1/2 rounded bg-white/5" />
                                <div className="h-4 w-2/3 rounded bg-white/5" />
                            </div>
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute bottom-6 right-6 px-4 py-2 rounded-full bg-[#7b2dff] text-white text-sm font-medium shadow-lg shadow-[#7b2dff]/20">
                            Live Updates
                        </div>
                    </SpotlightCard>
                </motion.div>
            </div>
        </section>
    );
};
