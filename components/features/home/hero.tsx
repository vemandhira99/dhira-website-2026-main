"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight, Play, Activity } from "lucide-react";
import { ParticleSwarm } from "@/components/ui/particle-swarm";
import { useState, useEffect } from "react";
import { CONTENT } from "@/lib/content";

export function Hero() {
    const [startClarity, setStartClarity] = useState(false);
    const [subHeaderVisible, setSubHeaderVisible] = useState(false);

    // Scroll Animation Hooks
    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);
    const scale = useTransform(scrollY, [0, 300], [1, 0.9]);

    useEffect(() => {
        // Trigger Clarity formation after typing
        const timer1 = setTimeout(() => {
            setStartClarity(true);
        }, 2800);

        // Show subheader after formation
        const timer2 = setTimeout(() => {
            setSubHeaderVisible(true);
        }, 6500);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, []);

    return (
        <section className="relative w-full h-[100vh] min-h-[700px] flex flex-col items-center justify-center overflow-hidden bg-slate-50 noise-overlay">
            {/* Horizon Glow Top */}
            <div className="absolute top-0 left-0 right-0 h-96 horizon-glow z-10" />

            {/* Particle Swarm */}
            <motion.div style={{ opacity, scale }} className="absolute inset-0 w-full h-full">
                <ParticleSwarm targets={[
                    { elementId: 'complexity-marker', triggered: true }
                ]} />
            </motion.div>

            <motion.div
                style={{ opacity, scale }}
                className="relative z-30 flex flex-col items-center text-center max-w-6xl mx-auto px-4"
            >

                {/* Manifesto Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 mb-10"
                >
                    <span className="w-10 h-px bg-dhira-royal" />
                    <span className="text-[10px] font-bold tracking-[0.5em] text-dhira-royal uppercase">
                        {CONTENT.hero.manifestoBadge}
                    </span>
                </motion.div>

                {/* Tagline */}
                <motion.div
                    className="mb-14 max-w-5xl"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 1.2 }}
                >
                    <p className="text-lg md:text-xl font-light tracking-tight leading-relaxed text-center">
                        <span className="bg-gradient-to-r from-dhira-royal to-blue-400 bg-clip-text text-transparent font-medium">DHIRA:</span>
                        <span className="text-slate-700 font-medium"> Powering Leadership Momentum</span>
                        <span className="text-slate-500"> through a </span>
                        <span className="bg-gradient-to-r from-dhira-royal to-dhira-gold bg-clip-text text-transparent font-semibold">Shared Intelligence Layer</span>
                    </p>
                </motion.div>

                {/* Headline */}
                <h1 className="text-6xl md:text-8xl font-normal tracking-tight text-slate-900 mb-6 leading-[1.05]">
                    {/* Part 1: Typed */}
                    {/* Part 1: Typed / Particle Hybrid */}
                    <span className="block mb-4">
                        <span className="text-slate-900">Turn </span>
                        <span id="complexity-marker" className="opacity-0 font-bold">Complexity</span>
                        <span className="text-slate-900"> Into</span>
                    </span>

                    {/* Part 2: Clarity Text - Normal Bold, Animated fade-in */}
                    <span className="block mt-8">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: startClarity ? 1 : 0, y: startClarity ? 0 : 10 }}
                            transition={{ duration: 1 }}
                            className="inline-block font-bold text-slate-900"
                        >
                            Clarity.
                        </motion.span>
                    </span>
                </h1>


                {/* Subheader - Engine related, less prominent */}
                <motion.p
                    className="text-lg md:text-xl text-slate-700 font-normal leading-relaxed max-w-3xl mb-12 tracking-tight"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: subHeaderVisible ? 1 : 0, y: subHeaderVisible ? 0 : 10 }}
                    transition={{ duration: 1.2 }}
                >
                    {CONTENT.hero.subHeadline[0]}
                    <br className="hidden md:block" />
                    {CONTENT.hero.subHeadline[1]}
                </motion.p>

                {/* CTA Buttons - Enhanced */}
                <motion.div
                    className="flex flex-col sm:flex-row items-center gap-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: subHeaderVisible ? 1 : 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                >
                    <button className="group pl-8 pr-6 py-3.5 rounded-full bg-dhira-royal hover:bg-dhira-royal/90 text-white font-semibold text-base transition-all duration-300 shadow-[0_4px_24px_rgba(37,99,235,0.2)] hover:shadow-[0_8px_32px_rgba(37,99,235,0.4)] hover:scale-[1.02] flex items-center gap-3">
                        {CONTENT.hero.cta.primary}
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>

                    <button className="group px-8 py-3.5 rounded-full bg-white border border-slate-200 text-slate-700 font-semibold text-base hover:border-slate-300 hover:bg-slate-50 transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.02] flex items-center gap-2">
                        <Play className="w-4 h-4 fill-slate-700" />
                        {CONTENT.hero.cta.secondary}
                    </button>
                </motion.div>
            </motion.div>

            {/* 3D Dashboard Teaser - Bottom 20% Preview with Scroll Integration */}
            <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 7, duration: 1.2, ease: "easeOut" }}
                style={{
                    // Fade out and transform as user scrolls
                    opacity: useTransform(scrollY, [0, 300], [1, 0.5]), // Kept visible longer
                    y: useTransform(scrollY, [0, 300], [0, -50]), // More subtle movement
                    perspective: '2000px',
                    perspectiveOrigin: 'center bottom'
                }}
                className="absolute bottom-0 left-0 right-0 h-[35vh] flex items-end justify-center z-20 pointer-events-none"
            >
                {/* Gradient fade at top - reduced to reveal more */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/40 to-transparent z-10"></div>

                {/* The tilted dashboard preview */}
                <div
                    className="relative w-[90vw] max-w-[1400px] h-[60vh] mb-[-25vh] rounded-t-3xl overflow-hidden shadow-[0_-20px_80px_rgba(15,23,42,0.1)]"
                    style={{
                        transform: 'rotateX(35deg) translateZ(-50px)', // Less tilt for better visibility
                        transformStyle: 'preserve-3d',
                        background: 'rgba(255, 255, 255, 0.45)',
                        backdropFilter: 'blur(30px) saturate(160%)',
                        border: '1px solid rgba(255, 255, 255, 0.6)',
                        borderBottom: 'none'
                    }}
                >
                    {/* Mockup dashboard top edge */}
                    <div className="p-8 h-full">
                        {/* Pipeline badges preview */}
                        <div className="flex items-center gap-4 mb-6 opacity-90">
                            <div className="bg-white border border-slate-200 px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
                                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                                <span className="text-[10px] font-bold text-slate-800 tracking-wide">{CONTENT.hero.dashboardTeaser.badges[0]}</span>
                            </div>
                            <div className="bg-white border border-slate-200 px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
                                <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
                                <span className="text-[10px] font-bold text-slate-800 tracking-wide">{CONTENT.hero.dashboardTeaser.badges[1]}</span>
                            </div>
                            <div className="bg-white border border-slate-200 px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
                                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                                <span className="text-[10px] font-bold text-slate-800 tracking-wide">{CONTENT.hero.dashboardTeaser.badges[2]}</span>
                            </div>
                            <div className="h-4 w-px bg-slate-200 mx-2"></div>
                            <span className="text-xs font-bold text-slate-700">{CONTENT.hero.dashboardTeaser.unifiedText}</span>
                        </div>

                        {/* Chart preview placeholder */}
                        <div className="w-full h-40 bg-gradient-to-br from-indigo-50/80 to-blue-50/80 rounded-2xl border border-slate-200 flex items-center justify-center opacity-100 shadow-inner">
                            <div className="text-slate-500/80 text-sm font-semibold flex items-center gap-2">
                                <Activity className="w-5 h-5" />
                                {CONTENT.hero.dashboardTeaser.chartText}
                            </div>
                        </div>
                    </div>

                    {/* Subtle shimmer effect */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)',
                            animation: 'shimmer 4s infinite'
                        }}
                    ></div>
                </div>

                {/* Scroll hint */}
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-slate-500"
                >
                    <span className="text-xs font-semibold tracking-wide uppercase">{CONTENT.hero.cta.scrollHint}</span>
                    <ChevronRight className="w-4 h-4 rotate-90" />
                </motion.div>
            </motion.div>
        </section>
    );
}
