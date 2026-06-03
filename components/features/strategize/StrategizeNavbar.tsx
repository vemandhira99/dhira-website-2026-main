"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";

const NAV_ITEMS = [
    { id: "fold-1", label: "The Mandate", step: "00" },
    { id: "fold-2", label: "Readiness Audit", step: "01" },
    { id: "fold-3", label: "Sovereign Blueprint", step: "02" },
    { id: "fold-4", label: "Governance Framework", step: "03" },
];

export function StrategizeNavbar() {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const scrollToSection = (id: string) => {
        setIsDrawerOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="fixed top-0 left-0 w-full z-50 h-20 mix-blend-difference text-white"
            >
                <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
                    {/* Brand */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <BrandLogo className="w-10 h-10 text-white" theme="dark" />
                        <div className="flex flex-col">
                            <span className="text-xl font-normal tracking-tight leading-none text-white">
                                DHIRA
                            </span>
                            <span className="text-[10px] tracking-[0.2em] uppercase opacity-70 mt-1 leading-none">
                                Strategize
                            </span>
                        </div>
                    </Link>

                    {/* Drawer Trigger */}
                    <button
                        onClick={() => setIsDrawerOpen(true)}
                        className="group flex items-center gap-3 px-4 py-2 hover:bg-white/10 rounded-full transition-all"
                    >
                        <span className="text-xs font-medium tracking-widest uppercase opacity-80 group-hover:opacity-100 transition-opacity">
                            Navigation
                        </span>
                        <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white group-hover:rotate-90 transition-all duration-300">
                            <Menu size={14} />
                        </div>
                    </button>
                </div>
            </motion.header>

            {/* Top Drawer */}
            <AnimatePresence>
                {isDrawerOpen && (
                    <motion.div
                        initial={{ y: "-100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "-100%" }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} // Custom Bezier for premium feel
                        className="fixed inset-0 z-[60] bg-[#0A0A0B] flex flex-col"
                    >
                        {/* Drawer Header */}
                        <div className="w-full h-20 flex items-center justify-between px-6 max-w-7xl mx-auto border-b border-white/10">
                            <div className="flex items-center gap-3 opacity-50">
                                <BrandLogo className="w-8 h-8" theme="dark" />
                                <span className="tracking-widest text-xs">MENU</span>
                            </div>
                            <button
                                onClick={() => setIsDrawerOpen(false)}
                                className="group flex items-center gap-3 px-4 py-2 hover:bg-white/10 rounded-full transition-all text-white"
                            >
                                <span className="text-xs font-medium tracking-widest uppercase opacity-80 group-hover:opacity-100 transition-opacity">
                                    Close
                                </span>
                                <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-[#D4AF37] group-hover:text-[#D4AF37] group-hover:rotate-90 transition-all duration-300">
                                    <X size={14} />
                                </div>
                            </button>
                        </div>

                        {/* Drawer Content */}
                        <div className="flex-1 flex items-center justify-center">
                            <div className="grid grid-cols-1 gap-y-2 w-full max-w-3xl px-6">
                                {NAV_ITEMS.map((item, index) => (
                                    <button
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        className="group flex items-baseline gap-6 w-full text-left py-6 border-b border-white/5 hover:border-[#D4AF37]/50 transition-colors relative overflow-hidden"
                                    >
                                        <span className="text-xs font-mono text-[#D4AF37] opacity-60 group-hover:opacity-100 transition-opacity translate-y-[-2px]">
                                            {item.step}
                                        </span>
                                        <span className="text-4xl md:text-5xl font-light text-white group-hover:translate-x-4 transition-transform duration-500 ease-out">
                                            {item.label}
                                        </span>
                                        <ArrowRight className="ml-auto text-[#D4AF37] opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />

                                        {/* Hover Gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37]/5 to-[#D4AF37]/0 opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Drawer Footer */}
                        <div className="h-20 border-t border-white/10 flex items-center justify-center">
                            <span className="text-[10px] text-white/30 tracking-[0.3em] uppercase">
                                DHIRA SYSTEM OS v4.2
                            </span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
