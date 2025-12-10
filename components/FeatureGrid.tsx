"use client";
import React from "react";
import { motion } from "framer-motion";
import {
    Users,
    Zap,
    Shield,
    Layout,
    Brain,
    Wallet,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const features = [
    {
        title: "Crew-First Architecture",
        description:
            "Forget per-user pricing. Our architecture is built around the Crew unit, allowing you to add unlimited members without billing anxiety.",
        icon: <Users className="w-6 h-6" />,
    },
    {
        title: "Real-Time Engine",
        description:
            "Live cursors, instant state synchronization, and conflict-free editing. Collaboration that moves as fast as you think, with zero refresh.",
        icon: <Zap className="w-6 h-6" />,
    },
    {
        title: "Enterprise Security",
        description:
            "Role-based access control, secure authentication, and data isolation. Built for mission-critical operations from day one.",
        icon: <Shield className="w-6 h-6" />,
    },
    {
        title: "Operations (Your TaskManager)",
        description:
            "Kanban, Table, and Sprint views. Visual planning with real-time updates across your entire crew.",
        icon: <Layout className="w-6 h-6" />,
    },
    {
        title: "IntelDeck (Your Crew's Brain)",
        description:
            "Collaborative knowledge base with real-time editing, version history, and seamless integration with Operations.",
        icon: <Brain className="w-6 h-6" />,
    },
    {
        title: "Simple Mission Budget",
        description:
            "Everything included. One price per crew. No hidden fees or per-seat upgrades.",
        icon: <Wallet className="w-6 h-6" />,
    },
];

export const FeatureGrid = () => {
    return (
        <section id="features" className="py-24 px-6 relative">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Built for mission-critical work
                    </h2>
                    <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                        Everything you need to manage your projects, documentation, and team in one place.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <SpotlightCard className="h-full p-8 bg-white/5 border-white/10">
                                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#7b2dff]/10 text-[#7b2dff] group-hover:bg-[#7b2dff]/20 transition-colors">
                                    {feature.icon}
                                </div>
                                <h3 className="mb-2 text-xl font-semibold text-white">
                                    {feature.title}
                                </h3>
                                <p className="text-zinc-400 leading-relaxed">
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
