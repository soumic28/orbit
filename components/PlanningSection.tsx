"use client";
import React from "react";
import { motion } from "framer-motion";
import { Calendar, RefreshCw, GitPullRequest, ListTodo, Map } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const planningFeatures = [
    {
        title: "Retrospectives",
        description: "Learn from every cycle. Built-in retro templates to capture insights and improve team performance.",
        icon: <RefreshCw size={24} />,
    },
    {
        title: "Roadmap Planning",
        description: "Visual roadmaps that connect strategy to execution. Drag-and-drop interface for easy adjustments.",
        icon: <Map size={24} />, // Reusing Map or finding a better one like Calendar or GitPullRequest
    },
    {
        title: "Sprint Management",
        description: "Manage sprints with ease. backlog grooming, capacity planning, and burndown charts.",
        icon: <ListTodo size={24} />,
    },
    {
        title: "Release Planning",
        description: "Coordinate releases across teams. Dependency tracking and release notes generation.",
        icon: <GitPullRequest size={24} />,
    },
];

export const PlanningSection = () => {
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
                        Planning - Retro and Roadmap
                    </motion.h2>
                    <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                        Plan your work, work your plan. Continuous improvement built-in.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {planningFeatures.map((feature, index) => (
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
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
