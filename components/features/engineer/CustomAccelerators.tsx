"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CONTENT } from "@/lib/content";

export function CustomAccelerators() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const { step, header, subheader, functionalPov, technicalPov, businessOutcome } = CONTENT.engineer.customAIAccelerators;

    // Gemstone animation
    const gemstoneRotate = useTransform(scrollYProgress, [0.3, 0.7], [0, 180]);
    const gemstoneScale = useTransform(scrollYProgress, [0.3, 0.5], [0.9, 1.1]);
    const laserOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0.4, 0]);

    return (
        <section
            id="fold-4"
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
                            <h3 className="text-xs font-bold text-violet-600 mb-3 uppercase tracking-widest opacity-80 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-violet-600" />
                                Technical POV
                            </h3>
                            <p className="text-slate-500 text-[15px] leading-relaxed border-l-2 border-slate-100 pl-6 group-hover:border-violet-200 transition-colors">
                                {technicalPov}
                            </p>
                        </div>
                    </div>

                    {/* Business Outcome Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-white border border-slate-200 p-8 rounded-2xl relative overflow-hidden group shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-500"
                    >
                        <div className="absolute top-0 left-0 w-2 h-full bg-violet-500" />
                        <h3 className="text-violet-600 font-bold tracking-widest text-[10px] uppercase mb-4">
                            Business Outcome
                        </h3>
                        <p className="text-slate-800 text-lg font-medium leading-snug relative z-10">
                            {businessOutcome}
                        </p>
                        <div className="absolute top-0 right-0 p-16 bg-violet-50/50 opacity-0 group-hover:opacity-100 rounded-bl-full blur-3xl transition-opacity duration-700" />
                    </motion.div>
                </div>

                {/* Visual - Right side */}
                <div className="relative h-[550px] md:h-[650px] w-full bg-white border border-slate-200/60 rounded-3xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] group order-last">
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />

                    {/* The DHIRA Mark Setting (Light Mode) */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-80 h-80 border border-slate-200 rounded-full flex items-center justify-center shadow-inner">
                            <div className="absolute inset-4 border border-slate-100 rounded-full border-dashed" />

                            {/* The Gemstone - Premium Glassmorphism */}
                            <motion.div
                                style={{ rotate: gemstoneRotate, scale: gemstoneScale }}
                                className="relative w-36 h-36"
                            >
                                {/* Octagonal Shape */}
                                <div className="absolute inset-0 bg-white/80 border-2 border-blue-100/50 rotate-45 flex items-center justify-center shadow-[0_15px_35px_-5px_rgba(59,130,246,0.1)] group-hover:border-blue-200 transition-colors backdrop-blur-sm">
                                    {/* Internal Glow */}
                                    <motion.div
                                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        className="w-full h-full bg-gradient-to-br from-blue-50 to-transparent"
                                    />
                                    {/* Intelligence Core */}
                                    <div className="absolute w-1/3 h-1/3 bg-blue-500/10 rounded-full blur-xl" />
                                </div>

                                {/* Industrial Detail: Corner markings */}
                                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-blue-500/20" />
                                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-blue-500/20" />
                            </motion.div>

                            {/* Refining Lasers - Subtle Cyan */}
                            <motion.div style={{ opacity: laserOpacity }} className="absolute inset-0">
                                <motion.div
                                    animate={{ left: ["5%", "95%"], top: ["30%", "60%"] }}
                                    transition={{ duration: 3, repeat: Infinity, repeatType: "mirror" }}
                                    className="absolute w-24 h-[1px] bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.5)] rotate-[-30deg]"
                                />
                                <motion.div
                                    animate={{ right: ["5%", "95%"], bottom: ["40%", "70%"] }}
                                    transition={{ duration: 2.5, repeat: Infinity, repeatType: "mirror", delay: 1 }}
                                    className="absolute w-32 h-[1px] bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.5)] rotate-[15deg]"
                                />
                            </motion.div>
                        </div>
                    </div>

                    {/* Industrial HUD */}
                    <div className="absolute bottom-8 left-8 font-mono text-[9px] font-bold text-slate-400">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                            AGENT::CUSTOM_ACCELERATOR_v7
                        </div>
                        <div className="opacity-60 mt-1">PROPRIETARY_LOGIC::ACTIVE</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
