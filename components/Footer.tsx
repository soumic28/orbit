import React from "react";
import Link from "next/link";
import { Twitter, Github, Linkedin, Instagram } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="bg-black pt-24 pb-12 px-6 border-t border-white/10 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24">
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6 group">
                            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#7b2dff] to-[#7b2dff]/50 flex items-center justify-center">
                                <div className="h-3 w-3 rounded-full bg-white" />
                            </div>
                            <span className="font-bold text-xl text-white tracking-tight">Orbitdesk</span>
                        </Link>
                        <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-xs">
                            The operating system for mission-driven teams. Scale without fear.
                        </p>
                        <div className="flex gap-4">
                            <SocialLink href="#" icon={<Twitter size={20} />} />
                            <SocialLink href="#" icon={<Github size={20} />} />
                            <SocialLink href="#" icon={<Linkedin size={20} />} />
                            <SocialLink href="#" icon={<Instagram size={20} />} />
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-6">Product</h4>
                        <ul className="space-y-4 text-sm text-zinc-400">
                            <FooterLink href="/features">Features</FooterLink>
                            <FooterLink href="/pricing">Pricing</FooterLink>
                            <FooterLink href="/changelog">Changelog</FooterLink>
                            <FooterLink href="/docs">Documentation</FooterLink>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-6">Company</h4>
                        <ul className="space-y-4 text-sm text-zinc-400">
                            <FooterLink href="/story">Our Story</FooterLink>
                            <FooterLink href="/blog">Blog</FooterLink>
                            <FooterLink href="/careers">Careers</FooterLink>
                            <FooterLink href="/support">Support</FooterLink>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-6">Legal</h4>
                        <ul className="space-y-4 text-sm text-zinc-400">
                            <FooterLink href="/legal/terms">Terms of Service</FooterLink>
                            <FooterLink href="/legal/privacy">Privacy Policy</FooterLink>
                            <FooterLink href="/legal/cookies">Cookies Policy</FooterLink>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-zinc-600 text-sm">
                        © {new Date().getFullYear()} Orbitdesk Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-zinc-500 text-xs font-medium">All systems operational</span>
                    </div>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute bottom-0 left-0 right-0 h-[500px] bg-gradient-to-t from-[#7b2dff]/10 to-transparent pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#7b2dff]/20 rounded-full blur-3xl pointer-events-none" />
        </footer>
    );
};

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <li>
        <Link href={href} className="hover:text-[#7b2dff] transition-colors block w-fit">
            {children}
        </Link>
    </li>
);

const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
    <a
        href={href}
        className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 hover:scale-110 transition-all"
    >
        {icon}
    </a>
);
