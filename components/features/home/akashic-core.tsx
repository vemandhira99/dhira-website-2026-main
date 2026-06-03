"use client";

import { motion } from "framer-motion";
import { CONTENT } from "@/lib/content";
import { Layers, Activity, Search, ShieldCheck, Globe, Zap, Cpu, Database, Network } from "lucide-react";
import Image from "next/image";

export function AkashicCore() {
    const content = (CONTENT as any).akashicCore;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section className="w-full bg-slate-50/50 overflow-hidden relative">
            {/* Background Texture - Premier Bold Grid & Glows */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Stronger Grid */}
                <div className="absolute inset-0 opacity-[0.05]"
                    style={{
                        backgroundImage: `linear-gradient(#BFA75D 1.5px, transparent 1.5px), linear-gradient(90deg, #BFA75D 1.5px, transparent 1.5px)`,
                        backgroundSize: '40px 40px'
                    }}
                />
                {/* Bolder, Richer Ambient Glows */}
                <div className="absolute top-0 right-0 w-[900px] h-[900px] bg-[radial-gradient(circle_at_center,#BFA75D,transparent_70%)] opacity-10 blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-[radial-gradient(circle_at_center,#D4AF37,transparent_70%)] opacity-10 blur-[80px]" />
            </div>


            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 w-full relative z-10 py-24 md:py-32">
                <motion.div
                    className="flex flex-col"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                >
                    {/* HEADER SECTION */}
                    <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-center">

                        {/* LEFT CONTENT - Styled like Problem Section but in Champagne Gold */}
                        <div className="w-full md:w-1/2 flex flex-col gap-8 order-2 md:order-1">
                            <motion.div variants={itemVariants}>
                                <div className="flex items-center gap-3 mb-8">
                                    <span className="w-10 h-px bg-[#BFA75D]" />
                                    <span className="text-[10px] font-bold tracking-[0.5em] text-[#BFA75D] uppercase">
                                        {content.subHighlights[2].title}
                                    </span>
                                </div>

                                <h2 className="text-6xl md:text-7xl lg:text-7xl font-normal tracking-[-0.05em] text-slate-950 leading-[1.1] mb-12">
                                    {content.subHighlights[2].primaryStatement}
                                </h2>
                                <div className="h-1.5 w-24 bg-gradient-to-r from-[#BFA75D] to-transparent mb-8" />
                            </motion.div>

                            <motion.div variants={itemVariants} className="flex flex-col gap-8">
                                <p className="text-xl md:text-2xl text-slate-800 font-light leading-relaxed max-w-2xl">
                                    {content.subHighlights[2].supportingParagraph}
                                </p>
                                <p className="text-lg text-slate-600 font-light leading-relaxed max-w-xl">
                                    {content.subHighlights[2].clarifyingParagraph}
                                </p>
                            </motion.div>

                            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-4">
                                <button className="group relative px-8 py-4 bg-slate-950 text-white rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-slate-950/30">
                                    <div className="absolute inset-0 bg-gradient-to-r from-[#BFA75D] via-[#D4AF37] to-[#BFA75D] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <span className="relative text-[13px] font-bold uppercase tracking-[0.15em] flex items-center gap-2 group-hover:text-white transition-colors">
                                        {content.ctas.primary}
                                        <Activity className="w-4 h-4 ml-1" />
                                    </span>
                                </button>
                                <button className="px-8 py-4 bg-transparent border-2 border-slate-200 text-slate-900 rounded-full hover:bg-white hover:border-[#BFA75D] transition-all text-[13px] font-bold uppercase tracking-[0.15em] hover:shadow-lg">
                                    {content.ctas.secondary}
                                </button>
                            </motion.div>
                        </div>

                        {/* RIGHT VISUAL - ORBITAL MAP */}
                        <div className="w-full md:w-1/2 flex justify-center order-1 md:order-2">
                            <AkashicOrbitalMap content={content.visual} />
                        </div>

                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function AkashicOrbitalMap({ content }: { content: any }) {
    // Custom icons
    const getIcon = (idx: number) => {
        const icons = [Layers, Globe, ShieldCheck, Database, Search, Cpu];
        return icons[idx % icons.length];
    };

    return (
        <div className="relative w-full max-w-[650px] aspect-square flex items-center justify-center perspective-[2000px]">

            {/* Stronger Ambient Glow for Boldness */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#BFA75D,transparent_60%)] opacity-20 blur-[90px]" />

            {/* Orbital Rings - Optimized for Performance */}
            {[1, 2, 3].map((ring, i) => (
                <motion.div
                    key={`ring-${i}`}
                    className="absolute rounded-full border border-[#BFA75D]/20 will-change-transform"
                    style={{
                        width: `${50 + (i * 20)}%`,
                        height: `${50 + (i * 20)}%`,
                    }}
                    animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                    transition={{
                        duration: 60 + (i * 15),
                        repeat: Infinity,
                        ease: "linear"
                    }}
                >
                    {/* Ring decoration */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#BFA75D]/60 rounded-full box-content border-[2px] border-transparent shadow-[0_0_10px_rgba(191,167,93,0.5)]" />
                </motion.div>
            ))}

            {/* SVG Layer for Connections & Energy */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none visible overflow-visible z-10">
                {content.nodes.map((_: string, idx: number) => {
                    const angleDeg = (idx * 60) - 90;
                    const angleRad = angleDeg * (Math.PI / 180);

                    const cx = 50;
                    const cy = 50;
                    const r = 38; // 38% radius to reach nodes approx
                    const x = cx + Math.cos(angleRad) * r;
                    const y = cy + Math.sin(angleRad) * r;

                    return (
                        <g key={`conn-${idx}`}>
                            {/* Static Line: Center to Node - More Visible */}
                            <line
                                x1={cx + "%"} y1={cy + "%"}
                                x2={x + "%"} y2={y + "%"}
                                stroke="#BFA75D"
                                strokeWidth="1.5"
                                strokeOpacity="0.3"
                                strokeDasharray="4 4"
                            />

                            {/* Optimized Particle - Reduced complexity */}
                            <motion.circle
                                cx={cx + "%"}
                                cy={cy + "%"}
                                r="2.5"
                                fill="#BFA75D"
                                opacity="0.8"
                                initial={{ opacity: 0 }}
                                animate={{
                                    cx: [cx + "%", x + "%"],
                                    cy: [cy + "%", y + "%"],
                                    opacity: [0, 0.8, 0]
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: idx * 0.4,
                                    ease: "linear"
                                }}
                            />
                        </g>
                    )
                })}
            </svg>

            {/* Nodes */}
            {content.nodes.map((label: string, idx: number) => {
                const angleDeg = (idx * 60) - 90;
                const angleRad = angleDeg * (Math.PI / 180);
                const radius = 240; // Pixel radius for transformation

                // Position calc
                const x = Math.cos(angleRad) * radius;
                const y = Math.sin(angleRad) * radius;

                const Icon = getIcon(idx);

                return (
                    <motion.div
                        key={idx}
                        className="absolute z-20"
                        style={{ x, y }}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 + (idx * 0.1), type: "spring", stiffness: 100 }}
                    >
                        <div className="group relative">
                            {/* Optimized Floating Animation */}
                            <motion.div
                                animate={{ y: [-4, 4] }}
                                transition={{
                                    duration: 3 + (idx * 0.3),
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    repeatType: "reverse"
                                }}
                                className="will-change-transform"
                            >
                                {/* Card - Bolder Shadow & Border */}
                                <div className="w-36 md:w-44 h-36 md:h-44 rounded-full bg-white/95 backdrop-blur-xl shadow-[0_15px_40px_rgba(191,167,93,0.15)] border border-white flex flex-col items-center justify-center p-4 transition-all duration-500 hover:scale-110 hover:shadow-[0_20px_60px_-10px_rgba(191,167,93,0.3)] hover:border-[#BFA75D] group-hover:z-50">
                                    <div className="w-10 h-10 mb-3 rounded-full bg-[#fcfaf4] border border-[#BFA75D]/20 flex items-center justify-center group-hover:bg-[#BFA75D] transition-colors duration-500 shadow-inner">
                                        <Icon className="w-4 h-4 text-[#BFA75D] group-hover:text-white transition-colors duration-500" strokeWidth={2} />
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest text-center leading-tight">
                                        {label}
                                    </span>
                                </div>
                            </motion.div>

                            {/* Simplified Impact Pulse */}
                            <motion.div
                                className="absolute inset-0 rounded-full border border-[#BFA75D]/40 will-change-transform"
                                animate={{
                                    scale: [1, 1.2],
                                    opacity: [0, 0.4, 0]
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: idx * 0.4 + 1.5,
                                    ease: "easeOut"
                                }}
                            />
                        </div>
                    </motion.div>
                );
            })}

            {/* CENTER CORE - RESTORED LOGO */}
            <div className="absolute z-30 pb-12">
                <motion.div
                    className="relative"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* The Brain/Circuit Graphic */}
                    <div className="w-56 h-56 relative rounded-full border border-[#BFA75D]/30 bg-white shadow-[0_0_80px_-10px_rgba(191,167,93,0.3)] flex items-center justify-center overflow-hidden group">

                        {/* Core Pulse Animation */}
                        <div className="absolute inset-0 bg-[#BFA75D]/10 rounded-full animate-pulse" />
                        <div className="absolute inset-3 border border-[#BFA75D]/20 rounded-full" />

                        {/* Rotating internal layer */}
                        <motion.div
                            className="absolute inset-[10%] border border-[#BFA75D]/40 border-dashed rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        />

                        {/* Central Logo Image - RESTORED */}
                        <div className="relative z-10 w-32 h-32 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
                            <Image
                                src="/assets/akashic-logo.png"
                                alt="Akashic Logo"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>

                    {/* The Pill Label */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-1/2 z-40">
                        <motion.div
                            className="bg-[#0f172a] text-white text-[10px] font-bold tracking-[0.4em] py-3 px-8 rounded-full shadow-2xl border border-slate-700 whitespace-nowrap flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                            AKASHIC
                        </motion.div>
                    </div>
                </motion.div>
            </div>

        </div>
    );
}
