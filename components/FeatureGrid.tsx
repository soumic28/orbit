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
        header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100" />,
        className: "md:col-span-2",
    },
    {
        title: "Real-Time Engine",
        description:
            "Live cursors, instant state synchronization, and conflict-free editing. Collaboration that moves as fast as you think.",
        icon: <Zap className="w-4 h-4 text-neutral-500" />,
        header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100" />,
        className: "md:col-span-1",
    },
    {
        title: "Enterprise Security",
        description:
            "Role-based access control, secure authentication, and data isolation. Built for mission-critical operations.",
        icon: <Shield className="w-4 h-4 text-neutral-500" />,
        header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100" />,
        className: "md:col-span-1",
    },
    {
        title: "Operations (Your TaskManager)",
        description:
            "Kanban, Table, and Sprint views. Visual planning with real-time updates across your entire crew.",
        icon: <Layout className="w-4 h-4 text-neutral-500" />,
        header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100" />,
        className: "md:col-span-2",
    },
    {
        title: "IntelDeck (Your Crew's Brain)",
        description:
            "Collaborative knowledge base with real-time editing, version history, and seamless integration.",
        icon: <Brain className="w-4 h-4 text-neutral-500" />,
        header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100" />,
        className: "md:col-span-1",
    },
    {
        title: "Simple Mission Budget",
        description:
            "Everything included. One price per crew. No hidden fees or per-seat upgrades.",
        icon: <Wallet className="w-4 h-4 text-neutral-500" />,
        header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100" />,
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
