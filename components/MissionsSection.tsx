"use client";
import React from "react";
import { motion } from "framer-motion";
import { Target, Flag, Map, Compass } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const missions = [
    {
        title: "Mission Control",
        description: "Centralized dashboard for all your active missions. Track progress, blockers, and velocity in real-time.",
        icon: <Target size={24} />,
    },
    {
        title: "Milestone Tracking",
        description: "Break down big goals into achievable milestones. Celebrate wins and keep the momentum going.",
        icon: <Flag size={24} />,
    },
    {
        title: "Strategic Mapping",
        description: "Visualize your path to success. Connect daily tasks to high-level objectives.",
        icon: <Map size={24} />,
    },
    {
        title: "Team Alignment",
        description: "Keep everyone moving in the same direction. Clear objectives, clear ownership.",
        icon: <Compass size={24} />,
    },
];

export const MissionsSection = () => {
    return (
        <section className="py-24 px-6 relative">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-5xl font-bold text-white mb-4"
                    >
                        Missions
                    </motion.h2>
                    <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                        Execute with precision. Turn strategy into action.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {missions.map((mission, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="h-full"
                        >
                            <SpotlightCard className="h-full p-6 bg-white/5 border-white/10">
                                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#7b2dff]/10 text-[#7b2dff]">
                                    {mission.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    {mission.title}
                                </h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">
                                    {mission.description}
                                </p>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
