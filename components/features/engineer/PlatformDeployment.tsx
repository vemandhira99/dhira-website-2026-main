"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CONTENT } from "@/lib/content";

export function PlatformDeployment() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const { step, header, subheader, functionalPov, technicalPov, businessOutcome } = CONTENT.engineer.platformDeployment;

    // Tower assembly animation
    const block1Y = useTransform(scrollYProgress, [0.1, 0.3], [150, 0]);
    const block1Opacity = useTransform(scrollYProgress, [0.1, 0.2], [0, 1]);

    const block2Y = useTransform(scrollYProgress, [0.2, 0.4], [150, 0]);
    const block2Opacity = useTransform(scrollYProgress, [0.2, 0.3], [0, 1]);

    const block3Y = useTransform(scrollYProgress, [0.3, 0.5], [150, 0]);
    const block3Opacity = useTransform(scrollYProgress, [0.3, 0.4], [0, 1]);

    const beamOpacity = useTransform(scrollYProgress, [0.1, 0.5], [0.6, 0]);

    return (
        <section
            id="fold-2"
            ref={containerRef}
            className="relative min-h-screen bg-[#FDFDFD] py-32 flex items-center justify-center overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Content - Left side */}
                <div className="order-first">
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
                            <h3 className="text-xs font-bold text-emerald-600 mb-3 uppercase tracking-widest opacity-80 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                                Technical POV
                            </h3>
                            <p className="text-slate-500 text-[15px] leading-relaxed border-l-2 border-slate-100 pl-6 group-hover:border-emerald-200 transition-colors">
                                {technicalPov}
                            </p>
                        </div>
                    </div>

                    {/* Business Outcome Card - Refined for Light Mode */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white border border-slate-200 p-8 rounded-2xl relative overflow-hidden group shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-500"
                    >
                        <div className="absolute top-0 left-0 w-2 h-full bg-blue-600" />
                        <h3 className="text-blue-600 font-bold tracking-widest text-[10px] uppercase mb-4">
                            Business Outcome
                        </h3>
                        <p className="text-slate-800 text-lg font-medium leading-snug relative z-10">
                            {businessOutcome}
                        </p>

                        {/* Interactive Accent */}
                        <div className="absolute top-0 right-0 p-16 bg-blue-50 opacity-0 group-hover:opacity-100 rounded-bl-full blur-3xl transition-opacity duration-700" />
                    </motion.div>
                </div>

                {/* Visual - Right side */}
                <div className="relative h-[550px] md:h-[650px] w-full bg-white border border-slate-200/60 rounded-3xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] group order-last">
                    {/* Background Horizon */}
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.02)_0%,_transparent_70%)]" />

                    {/* The Tower Assembly */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pt-20">
                        <div className="relative w-64 h-96 flex flex-col-reverse items-center">

                            {/* Block 1 (Base) - Glassmorphic Gold */}
                            <motion.div
                                style={{ y: block1Y, opacity: block1Opacity }}
                                className="w-48 h-24 bg-white/60 border border-[#D4AF37]/40 backdrop-blur-md relative z-30 shadow-sm rounded-lg"
                            >
                                <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold tracking-tighter text-[#D4AF37]">CORE_INFRA</div>
                                <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/5 to-transparent" />
                            </motion.div>

                            {/* Block 2 (Middle) */}
                            <motion.div
                                style={{ y: block2Y, opacity: block2Opacity }}
                                className="w-40 h-24 bg-white/60 border border-[#D4AF37]/30 backdrop-blur-md relative z-20 -mb-2 shadow-sm rounded-lg"
                            >
                                <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold tracking-tighter text-[#D4AF37]">DATA_WAREHOUSE</div>
                            </motion.div>

                            {/* Block 3 (Top) */}
                            <motion.div
                                style={{ y: block3Y, opacity: block3Opacity }}
                                className="w-32 h-24 bg-white/60 border border-[#D4AF37]/20 backdrop-blur-md relative z-10 -mb-2 shadow-sm rounded-lg"
                            >
                                <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold tracking-tighter text-[#D4AF37]">AI_RUNTIME</div>
                            </motion.div>

                            {/* Assembly Beams - Subtle Blue */}
                            <motion.div style={{ opacity: beamOpacity }} className="absolute inset-0 pointer-events-none">
                                <div className="absolute top-[-50px] left-1/4 w-[1px] h-[150%] bg-gradient-to-b from-transparent via-blue-400/40 to-transparent" />
                                <div className="absolute top-[-50px] right-1/4 w-[1px] h-[150%] bg-gradient-to-b from-transparent via-blue-400/40 to-transparent" />
                            </motion.div>
                        </div>
                    </div>

                    {/* HUD Overlays - Refined for Light Mode */}
                    <div className="absolute top-8 left-8 font-mono text-[9px] font-bold text-slate-400 flex flex-col gap-1.5">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            DHIRA_SHELL_v4.2 // PRODUCTION_READY
                        </div>
                        <div className="opacity-60">INSTANCE: AKASHIC_CORE_PROX</div>
                    </div>

                    <div className="absolute bottom-8 right-8 text-right">
                        <div className="text-[24px] font-bold text-slate-900 leading-none">85%</div>
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Consistency Score</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
