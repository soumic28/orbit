"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const CTA = () => {
    return (
        <section className="py-24 px-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#7b2dff]/10 pointer-events-none" />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-6xl font-bold text-white mb-6"
                >
                    Ready to launch your crew?
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto"
                >
                    Start free. Add unlimited members. Scale your mission.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link
                        href="/register"
                        className="h-14 px-8 rounded-full bg-white text-black font-semibold flex items-center gap-2 hover:bg-zinc-200 transition-colors"
                    >
                        Start Your First Crew Free <ArrowRight size={16} />
                    </Link>
                    <Link
                        href="#features"
                        className="h-14 px-8 rounded-full bg-black border border-zinc-800 text-white font-medium flex items-center gap-2 hover:bg-zinc-900 transition-colors"
                    >
                        Explore Features
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};
