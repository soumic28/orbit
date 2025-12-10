"use client";
import React from "react";
import { motion } from "framer-motion";
import { Code2, Rocket, Users, Globe } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const teams = [
    {
        title: "Product Teams",
        description: "End-to-end product workflow from ideation to launch. Sprint planning with Operations.",
        icon: <Rocket size={24} />,
    },
    {
        title: "Engineering Teams",
        description: "Technical documentation meets task execution in one place. Feature docs in IntelDeck.",
        icon: <Code2 size={24} />,
    },
    {
        title: "Startups",
        description: "Affordable all-in-one workspace. Keep your burn rate low and your velocity high.",
        icon: <Users size={24} />,
    },
    {
        title: "Remote Teams",
        description: "Real-time collaboration, any timezone. Live cursors and instant state sync.",
        icon: <Globe size={24} />,
    },
];

export const Teams = () => {
    return (
        <section className="py-24 px-6 bg-black/20">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-5xl font-bold text-white mb-4"
                    >
                        Built for teams like yours
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {teams.map((team, index) => (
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
                                    {team.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    {team.title}
                                </h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">
                                    {team.description}
                                </p>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
