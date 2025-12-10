import React from "react";
import Link from "next/link";

export const Footer = () => {
    return (
        <footer className="border-t border-white/10 bg-black py-12 px-6 relative z-10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-md bg-[#7b2dff] flex items-center justify-center">
                            <div className="h-2 w-2 rounded-full bg-white" />
                        </div>
                        <span className="font-bold text-xl text-white">Orbitdesk</span>
                    </div>
                    <p className="text-zinc-500 text-sm">
                        Your Mission OS. Finally.
                    </p>
                </div>

                <div className="flex items-center gap-8 text-sm font-medium text-zinc-400">
                    <Link href="/register" className="hover:text-[#7b2dff] transition-colors">Start Free</Link>
                    <Link href="#features" className="hover:text-[#7b2dff] transition-colors">Features</Link>
                    <Link href="#" className="hover:text-[#7b2dff] transition-colors">Twitter</Link>
                    <Link href="#" className="hover:text-[#7b2dff] transition-colors">GitHub</Link>
                </div>

                <p className="text-sm text-zinc-600">
                    © {new Date().getFullYear()} Orbitdesk Inc.
                </p>
            </div>
        </footer>
    );
};
