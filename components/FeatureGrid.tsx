"use client";
import React from "react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import {
    Users,
    Zap,
    Shield,
    Layout,
    Brain,
    Wallet,
} from "lucide-react";

const features = [
    {
        title: "Crew-First Architecture",
        description:
            "Forget per-user pricing. Our architecture is built around the Crew unit, allowing you to add unlimited members without billing anxiety.",
        icon: <Users className="w-4 h-4 text-neutral-500" />,
        header: (
            <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 border border-white/5 relative overflow-hidden group-hover/bento:border-white/10 transition-colors">
                <div className="absolute inset-0 bg-grid-white/[0.05]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-[#7b2dff]/20 flex items-center justify-center border border-[#7b2dff]/30 z-10">
                        <Users className="text-[#7b2dff]" size={20} />
                    </div>
                    <div className="flex -space-x-3">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-8 w-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-xs text-neutral-400">
                                U{i}
                            </div>
                        ))}
                        <div className="h-8 w-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-xs text-neutral-400">
                            +
                        </div>
                    </div>
                </div>
            </div>
        ),
        className: "md:col-span-2",
    },
    {
        title: "Real-Time Engine",
        description:
            "Live cursors, instant state synchronization, and conflict-free editing. Collaboration that moves as fast as you think.",
        icon: <Zap className="w-4 h-4 text-neutral-500" />,
        header: (
            <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 border border-white/5 relative overflow-hidden group-hover/bento:border-white/10 transition-colors">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                        <div className="absolute -inset-4 bg-[#7b2dff] blur-xl opacity-20 animate-pulse" />
                        <Zap className="text-[#7b2dff] relative z-10" size={40} />
                    </div>
                </div>
            </div>
        ),
        className: "md:col-span-1",
    },
    {
        title: "Enterprise Security",
        description:
            "Role-based access control, secure authentication, and data isolation. Built for mission-critical operations.",
        icon: <Shield className="w-4 h-4 text-neutral-500" />,
        header: (
            <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 border border-white/5 relative overflow-hidden group-hover/bento:border-white/10 transition-colors">
                <div className="absolute inset-0 flex items-center justify-center">
                    <Shield className="text-emerald-500/50" size={60} strokeWidth={1} />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-2 w-2 bg-emerald-500 rounded-full animate-ping" />
                    </div>
                </div>
            </div>
        ),
        className: "md:col-span-1",
    },
    {
        title: "Operations (Your TaskManager)",
        description:
            "Kanban, Table, and Sprint views. Visual planning with real-time updates across your entire crew.",
        icon: <Layout className="w-4 h-4 text-neutral-500" />,
        header: (
            <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 border border-white/5 relative overflow-hidden group-hover/bento:border-white/10 transition-colors p-4">
                <div className="flex gap-2 mb-2">
                    <div className="h-2 w-2 rounded-full bg-red-500/50" />
                    <div className="h-2 w-2 rounded-full bg-yellow-500/50" />
                    <div className="h-2 w-2 rounded-full bg-green-500/50" />
                </div>
                <div className="space-y-2">
                    <div className="h-2 w-3/4 rounded bg-white/10" />
                    <div className="h-2 w-1/2 rounded bg-white/10" />
                    <div className="flex gap-2 mt-4">
                        <div className="h-16 w-1/3 rounded bg-white/5 border border-white/5" />
                        <div className="h-16 w-1/3 rounded bg-white/5 border border-white/5" />
                        <div className="h-16 w-1/3 rounded bg-white/5 border border-white/5" />
                    </div>
                </div>
            </div>
        ),
        className: "md:col-span-2",
    },
    {
        title: "IntelDeck (Your Crew's Brain)",
        description:
            "Collaborative knowledge base with real-time editing, version history, and seamless integration.",
        icon: <Brain className="w-4 h-4 text-neutral-500" />,
        header: (
            <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 border border-white/5 relative overflow-hidden group-hover/bento:border-white/10 transition-colors p-4 flex flex-col justify-center items-center">
                <div className="w-12 h-16 border border-white/20 rounded bg-white/5 relative flex flex-col p-2 gap-1">
                    <div className="h-1 w-full bg-white/20 rounded" />
                    <div className="h-1 w-3/4 bg-white/20 rounded" />
                    <div className="h-1 w-full bg-white/20 rounded" />
                    <div className="h-1 w-1/2 bg-white/20 rounded" />
                </div>
            </div>
        ),
        className: "md:col-span-1",
    },
    {
        title: "Simple Mission Budget",
        description:
            "Everything included. One price per crew. No hidden fees or per-seat upgrades.",
        icon: <Wallet className="w-4 h-4 text-neutral-500" />,
        header: (
            <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 border border-white/5 relative overflow-hidden group-hover/bento:border-white/10 transition-colors flex items-center justify-center">
                <div className="text-4xl font-bold text-white/10 group-hover/bento:text-white/20 transition-colors">
                    $29
                </div>
            </div>
        ),
        className: "md:col-span-2",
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
                <BentoGrid className="max-w-4xl mx-auto md:auto-rows-[20rem]">
                    {features.map((item, i) => (
                        <BentoGridItem
                            key={i}
                            title={item.title}
                            description={item.description}
                            header={item.header}
                            icon={item.icon}
                            className={item.className}
                        />
                    ))}
                </BentoGrid>
            </div>
        </section>
    );
};
