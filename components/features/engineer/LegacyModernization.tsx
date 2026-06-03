"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CONTENT } from "@/lib/content";

export function LegacyModernization() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const { step, header, subheader, functionalPov, technicalPov, businessOutcome } = CONTENT.engineer.legacyModernization;

    // Portal animation
    const portalScale = useTransform(scrollYProgress, [0.3, 0.5], [0.9, 1.1]);
    const portalOpacity = useTransform(scrollYProgress, [0.3, 0.4], [0, 1]);

    return (
        <section
            id="fold-3"
            ref={containerRef}
            className="relative min-h-screen bg-[#FDFDFD] py-32 flex items-center justify-center overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Visual - Left side */}
                <div className="relative h-[550px] md:h-[650px] w-full bg-white border border-slate-200/60 rounded-3xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-slate-50 to-white" />

                    {/* The Archway (Legacy) - Refined for Light Mode */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-80 h-[450px] border-[12px] border-slate-100 rounded-t-full shadow-inner flex items-center justify-center overflow-hidden bg-slate-50/30">
                            {/* Texture overlay */}
                            <div className="absolute inset-0 opacity-[0.03] bg-[size:20px_20px] bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)]" />

                            {/* Modernization Portal - DHIRA Blue */}
                            <motion.div
                                style={{ scale: portalScale, opacity: portalOpacity }}
                                className="relative w-64 h-64 rounded-full flex items-center justify-center"
                            >
                                {/* Portal Rings */}
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 border-2 border-dashed border-blue-500/20 rounded-full"
                                />
                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-6 border border-blue-400/40 rounded-full shadow-[0_0_30px_rgba(59,130,246,0.2)]"
                                />

                                {/* Inner Core */}
                                <div className="w-32 h-32 bg-blue-500/5 rounded-full blur-2xl animate-pulse" />

                                {/* Emerging Golden Shapes */}
                                <motion.div
                                    animate={{
                                        y: [15, -15, 15],
                                        rotate: [0, 180, 360],
                                        scale: [1, 1.1, 1]
                                    }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute w-14 h-14 bg-white border border-[#D4AF37]/40 shadow-sm rounded-md transform rotate-45 flex items-center justify-center"
                                >
                                    <div className="w-1/2 h-1/2 bg-[#D4AF37]/10 rounded-sm" />
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Grey "Legacy" Particles */}
                    <div className="absolute bottom-0 left-0 w-full h-1/3 pointer-events-none">
                        {Array.from({ length: 12 }).map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ y: 50, x: Math.random() * 400 - 200, opacity: 0 }}
                                animate={{ y: -350, opacity: [0, 0.3, 0] }}
                                transition={{
                                    duration: 4 + Math.random() * 2,
                                    repeat: Infinity,
                                    delay: Math.random() * 5
                                }}
                                className="absolute left-1/2 w-1.5 h-1.5 bg-slate-300 rounded-full blur-[1px]"
                            />
                        ))}
                    </div>

                    {/* Industrial HUD */}
                    <div className="absolute top-8 right-8 text-right font-mono text-[9px] font-bold text-slate-400">
                        <div className="text-blue-600">PROCESS: MONOLITH_DECOUPLE</div>
                        <div>LATENCY: 0.04ms</div>
                    </div>
                </div>

                {/* Content - Right side */}
                <div className="order-last lg:order-none">
                    <div className="flex items-center gap-4 mb-8">
                        <span className="text-blue-600 font-mono text-xs tracking-widest uppercase bg-blue-50 px-3 py-1.5 rounded-md font-bold border border-blue-100/50">
                            {step}
                        </span>
                        <div className="h-[1px] bg-slate-200 flex-1" />
                    </div>

                    <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8 leading-tight tracking-tight">
                        {header}
                    </h2>

                    <p className="text-xl text-slate-600 mb-12 font-medium leading-relaxed">
                        {subheader}
                    </p>

                    <div className="grid grid-cols-1 gap-10 mb-12">
                        <div className="group">
                            <h3 className="text-xs font-bold text-blue-600 mb-3 uppercase tracking-widest opacity-80 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                                Functional POV
                            </h3>
                            <p className="text-slate-500 text-[15px] leading-relaxed border-l-2 border-slate-100 pl-6 group-hover:border-blue-200 transition-colors">
                                {functionalPov}
                            </p>
                        </div>
                        <div className="group">
                            <h3 className="text-xs font-bold text-amber-600 mb-3 uppercase tracking-widest opacity-80 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                                Technical POV
                            </h3>
                            <p className="text-slate-500 text-[15px] leading-relaxed border-l-2 border-slate-100 pl-6 group-hover:border-amber-200 transition-colors">
                                {technicalPov}
                            </p>
                        </div>
                    </div>

                    {/* Business Outcome Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white border border-slate-200 p-8 rounded-2xl relative overflow-hidden group shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-500"
                    >
                        <div className="absolute top-0 left-0 w-2 h-full bg-amber-500" />
                        <h3 className="text-amber-600 font-bold tracking-widest text-[10px] uppercase mb-4">
                            Business Outcome
                        </h3>
                        <p className="text-slate-800 text-lg font-medium leading-snug relative z-10">
                            {businessOutcome}
                        </p>
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
