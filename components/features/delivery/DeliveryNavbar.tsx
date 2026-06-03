"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV_ITEMS = [
    { id: "fold-1", label: "The Mandate", step: "00" },
    { id: "fold-2", label: "The Friction", step: "01" },
    { id: "strategize", label: "Strategize Protocol", step: "02" },
    { id: "ai-readiness-audit", label: "Readiness Audit", step: "03" },
    { id: "governance-framework", label: "Governance Guard", step: "04" },
    { id: "engineer", label: "Engineer Protocol", step: "05" },
    { id: "custom-accelerators", label: "Custom Moat", step: "06" },
];

export function DeliveryNavbar({ pillar }: { pillar?: "strategize" | "engineer" }) {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const scrollToSection = (id: string) => {
        setIsDrawerOpen(false);

        // Use hash for all protocol/stage links
        if (id !== "fold-1" && id !== "fold-2") {
            if (window.location.hash === `#${id}`) {
                const element = document.getElementById(id) || document.getElementById("fold-3");
                if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                }
            } else {
                window.location.hash = id;
            }
            return;
        }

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
                className="fixed top-0 left-0 w-full z-50 h-20 bg-white/70 backdrop-blur-xl border-b border-slate-200/50"
            >
                <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
                    {/* Brand */}
                    <Link href="/delivery" className="flex items-center gap-3 group">
                        <BrandLogo className="w-10 h-10" theme="light" />
                        <div className="flex flex-col">
                            <span className="text-xl font-bold tracking-tight leading-none text-slate-900">
                                DHIRA
                            </span>
                            <span className="text-[10px] tracking-[0.2em] uppercase text-blue-600 mt-1 leading-none font-bold">
                                Delivery
                            </span>
                        </div>
                    </Link>

                    {/* Drawer Trigger */}
                    <button
                        onClick={() => setIsDrawerOpen(true)}
                        className="group flex items-center gap-3 px-4 py-2 hover:bg-slate-50 rounded-full transition-all border border-slate-200"
                    >
                        <span className="text-xs font-semibold tracking-widest uppercase text-slate-500 group-hover:text-slate-900 transition-colors">
                            Navigation
                        </span>
                        <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-blue-600 group-hover:rotate-90 transition-all duration-300">
                            <Menu size={14} className="text-slate-600 group-hover:text-blue-600" />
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
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-[60] bg-white flex flex-col"
                    >
                        {/* Drawer Header */}
                        <div className="w-full h-20 flex items-center justify-between px-6 max-w-7xl mx-auto border-b border-slate-100">
                            <div className="flex items-center gap-3 opacity-50">
                                <BrandLogo className="w-8 h-8" theme="light" />
                                <span className="tracking-widest text-xs font-bold text-slate-400">MENU</span>
                            </div>
                            <button
                                onClick={() => setIsDrawerOpen(false)}
                                className="group flex items-center gap-3 px-4 py-2 hover:bg-slate-50 rounded-full transition-all text-slate-900"
                            >
                                <span className="text-xs font-semibold tracking-widest uppercase opacity-70 group-hover:opacity-100 transition-opacity">
                                    Close
                                </span>
                                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-blue-600 group-hover:text-blue-600 group-hover:rotate-90 transition-all duration-300">
                                    <X size={14} />
                                </div>
                            </button>
                        </div>

                        {/* Drawer Content */}
                        <div className="flex-1 flex items-center justify-center">
                            <div className="grid grid-cols-1 gap-y-1 w-full max-w-3xl px-6">
                                {NAV_ITEMS.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        className="group flex items-baseline gap-6 w-full text-left py-4 md:py-6 border-b border-slate-50 hover:border-blue-200 transition-colors relative overflow-hidden"
                                    >
                                        <span className="text-xs font-mono text-blue-600 opacity-60 group-hover:opacity-100 transition-opacity translate-y-[-2px] font-bold">
                                            {item.step}
                                        </span>
                                        <span className="text-3xl md:text-5xl font-light text-slate-900 group-hover:translate-x-4 transition-transform duration-500 ease-out font-bold">
                                            {item.label}
                                        </span>
                                        <ArrowRight className="ml-auto text-blue-600 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />

                                        {/* Hover Indicator */}
                                        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Drawer Footer */}
                        <div className="h-24 border-t border-slate-100 flex items-center justify-center bg-slate-50/50">
                            <div className="flex flex-col items-center gap-2">
                                <span className="text-[10px] text-slate-400 tracking-[0.4em] uppercase font-bold">
                                    DHIRA SYSTEM OS v4.2 // DELIVERY_MODULE
                                </span>
                                <div className="flex gap-4">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-200 animate-pulse delay-75" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
