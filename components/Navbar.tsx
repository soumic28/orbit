"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Features", href: "#features" },
        { name: "Method", href: "#method" },
        { name: "Customers", href: "#customers" },
        { name: "Changelog", href: "#changelog" },
        { name: "Pricing", href: "#pricing" },
    ];

    return (
        <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-white to-white/50 flex items-center justify-center">
                        <div className="h-3 w-3 rounded-full bg-black" />
                    </div>
                    <span className="font-medium text-white tracking-tight group-hover:text-white/80 transition-colors">
                        Orbitdesk
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm text-zinc-400 hover:text-white transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <Link
                        href="/login"
                        className="text-sm text-zinc-400 hover:text-white transition-colors"
                    >
                        Sign in
                    </Link>
                    <Link
                        href="/signup"
                        className="text-sm bg-[#7b2dff] text-white px-4 py-2 rounded-full font-medium hover:bg-[#6b21e8] transition-all shadow-[0_0_15px_-3px_#7b2dff]"
                    >
                        Get Started
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-zinc-400 hover:text-white"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-white/5 bg-black"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="h-px bg-white/5 my-2" />
                            <Link
                                href="/login"
                                className="text-sm text-zinc-400 hover:text-white transition-colors"
                            >
                                Sign in
                            </Link>
                            <Link
                                href="/signup"
                                className="text-sm bg-[#7b2dff] text-white px-4 py-2 rounded-full font-medium text-center hover:bg-[#6b21e8] transition-all shadow-[0_0_15px_-3px_#7b2dff]"
                            >
                                Get Started
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
