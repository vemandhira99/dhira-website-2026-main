"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { CONTENT } from "@/lib/content";
import { Wrench, Shield, CheckCircle2, ArrowRight, Zap, Target } from "lucide-react";

export function DeliveryEngine() {
    const [pillar, setPillar] = useState<"strategize" | "engineer">("strategize");

    // Sync state with URL hash for navigation triggers
    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.replace('#', '');
            if (!hash) return;

            if (hash === 'strategize' || hash === 'engineer') {
                setPillar(hash as "strategize" | "engineer");
                const element = document.getElementById("fold-3");
                if (element) {
                    setTimeout(() => element.scrollIntoView({ behavior: "smooth" }), 100);
                }
            } else {
                // Check if it's a stage slug
                const allStages = [
                    ...CONTENT.deliveryUnified.strategize.stages.map(s => ({ ...s, pillar: 'strategize' as const })),
                    ...CONTENT.deliveryUnified.engineer.stages.map(s => ({ ...s, pillar: 'engineer' as const }))
                ];

                const matchingStage = allStages.find(s => s.label.toLowerCase().replace(/\s+/g, '-') === hash);

                if (matchingStage) {
                    setPillar(matchingStage.pillar);

                    // Scroll to the delivery section first to ensure context
                    const engineSection = document.getElementById("fold-3");
                    if (engineSection) {
                        engineSection.scrollIntoView({ behavior: "smooth" });
                    }

                    // Increased delay to ensure AnimatePresence transition completes and card is mounted
                    setTimeout(() => {
                        const element = document.getElementById(hash);
                        if (element) {
                            element.scrollIntoView({ behavior: "smooth" });
                        }
                    }, 1200);
                }
            }
        };

        // Initial check
        handleHashChange();

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const content = pillar === "strategize" ? CONTENT.deliveryUnified.strategize : CONTENT.deliveryUnified.engineer;

    return (
        <section id="fold-3" className="relative py-32 bg-[#FDFDFD] overflow-hidden min-h-screen border-t border-slate-100">
            {/* Morphing Atmospheric Background (Light Mode) */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={pillar}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className={`absolute inset-0 ${pillar === "strategize" ? "bg-blue-50/30" : "bg-orange-50/20"}`}
                    />
                </AnimatePresence>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_white_0%,_transparent_70%)]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                {/* Header & Functional UI (Pillar Picker) */}
                <div className="flex flex-col items-center mb-24">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-blue-600 font-mono text-[10px] tracking-[0.4em] uppercase mb-10 font-bold"
                    >
                        // Execution_Logic_Engine
                    </motion.span>

                    <h2 className="text-5xl md:text-7xl font-bold text-slate-900 mb-16 tracking-tighter text-center">
                        The Delivery Engine.
                    </h2>

                    {/* PILLAR PICKER (High Contrast Toggle) */}
                    <div className="relative p-2 bg-slate-100 rounded-full flex items-center gap-2 shadow-inner border border-slate-200/50">
                        {/* Selected Indicator */}
                        <motion.div
                            layoutId="pillar-bg"
                            animate={{
                                x: pillar === "strategize" ? 0 : "calc(100% - 10px)",
                                backgroundColor: pillar === "strategize" ? "#2563eb" : "#D4AF37"
                            }}
                            className="absolute inset-y-2 left-2 w-[calc(50%-2px)] rounded-full z-0 shadow-lg"
                        />

                        <button
                            onClick={() => setPillar("strategize")}
                            className={`relative z-10 px-10 py-4 rounded-full text-xs font-bold tracking-widest uppercase transition-colors duration-500 ${pillar === 'strategize' ? 'text-white' : 'text-slate-400'}`}
                        >
                            Strategize
                        </button>
                        <button
                            onClick={() => setPillar("engineer")}
                            className={`relative z-10 px-10 py-4 rounded-full text-xs font-bold tracking-widest uppercase transition-colors duration-500 ${pillar === 'engineer' ? 'text-white' : 'text-slate-400'}`}
                        >
                            Engineer
                        </button>
                    </div>
                </div>

                {/* Stage Grid */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={pillar}
                            initial={{ opacity: 0, scale: 0.98, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 1.02, y: -20 }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                        >
                            {content.stages.map((stage, idx) => (
                                <div
                                    key={stage.id}
                                    id={stage.label.toLowerCase().replace(/\s+/g, '-')}
                                    className="group flex flex-col relative h-full scroll-mt-32"
                                >
                                    {/* Stage Card */}
                                    <div className="flex-1 bg-white border border-slate-100 group-hover:border-blue-200 group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.06)] transition-all duration-500 p-10 rounded-[40px] relative overflow-hidden">

                                        {/* Stage Index */}
                                        <div className="flex items-center justify-between mb-10">
                                            <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-xs font-mono font-bold text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                                                0{idx + 1}
                                            </div>
                                            <div className="text-[10px] font-mono tracking-[0.2em] text-slate-300 font-bold">
                                                STAGE_ACTIVE
                                            </div>
                                        </div>

                                        <h3 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">
                                            {stage.label}
                                        </h3>

                                        <p className="text-slate-500 text-[15px] leading-relaxed mb-10 font-light">
                                            {stage.narrative}
                                        </p>

                                        {/* CEO Audit: Better terminonology grouping */}
                                        <div className="space-y-8">
                                            <div className="relative">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <Wrench size={14} className="text-blue-600" />
                                                    <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase font-mono">Engineering Core</span>
                                                </div>
                                                <p className="text-slate-900 text-sm font-medium leading-relaxed pl-6 border-l border-blue-100">
                                                    {stage.engineeringCore}
                                                </p>
                                            </div>

                                            <div className="relative">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <Target size={14} className="text-[#D4AF37]" />
                                                    <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase font-mono">Business Impact</span>
                                                </div>
                                                <p className="text-slate-900 text-sm font-medium leading-relaxed pl-6 border-l border-[#D4AF37]/30">
                                                    {stage.businessImpact}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Hover Glow Effect */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-blue-600/0 to-blue-600/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Bottom CTA / Branding */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-32 flex flex-col items-center border-t border-slate-100 pt-16"
                >
                    <div className="flex items-center gap-6 mb-8">
                        <CheckCircle2 size={18} className="text-emerald-500" />
                        <span className="text-slate-900 font-bold tracking-tight text-lg italic">
                            Everything is documented. Everything is sovereign.
                        </span>
                    </div>
                    <button className="flex items-center gap-4 group px-10 py-4 bg-slate-900 text-white rounded-full hover:bg-blue-600 transition-all font-bold text-xs tracking-widest uppercase">
                        Request Transformation Blueprint
                        <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
