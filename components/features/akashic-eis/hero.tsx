"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Scroll Animations
    // 0 -> 0.3 : Transition from Hero Text to Dashboard Focus

    // Text fades out and moves up
    const textOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const textScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
    const textY = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

    // Dashboard "Jumps In"
    // Starts low (teaser), tilted, transparency
    // Ends centered, flat, fully opaque
    const dashboardY = useTransform(scrollYProgress, [0, 0.35], ["40vh", "0vh"]);
    const dashboardRotate = useTransform(scrollYProgress, [0, 0.35], [25, 0]);
    const dashboardScale = useTransform(scrollYProgress, [0, 0.35], [0.9, 1]);
    const dashboardOpacity = useTransform(scrollYProgress, [0, 0.1, 0.35], [0.4, 1, 1]);

    return (
        <section
            ref={containerRef}
            className="h-[250vh] w-full relative bg-[#FDFDFD]"
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center perspective-[2000px]">

                {/* Background: Light Horizon Glow */}
                <div className="absolute inset-0 bg-[#FDFDFD] z-0">
                    {/* Soft Gradient at Bottom */}
                    <div className="absolute bottom-0 left-0 w-full h-[60vh] bg-gradient-to-t from-blue-50/80 via-indigo-50/30 to-transparent" />

                    {/* Subtle Glow Center */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[800px] bg-blue-100/40 blur-[150px] rounded-full" />

                    {/* Grid Overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.02)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)] pointer-events-none" />
                </div>

                {/* Content Container (Headline) - Fades out on scroll */}
                <motion.div
                    style={{ opacity: textOpacity, scale: textScale, y: textY }}
                    className="relative z-30 flex flex-col items-center text-center max-w-5xl px-6 -mt-20"
                >
                    {/* Visual Halo for Legibility */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/60 blur-[80px] -z-10 rounded-full mix-blend-overlay" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-white/40 blur-[40px] -z-10 rounded-full" />

                    {/* Badge */}
                    <motion.div className="mb-8">
                        <span className="px-4 py-1.5 rounded-full border border-blue-200 bg-white/80 backdrop-blur-md text-blue-600 text-xs font-bold tracking-[0.2em] shadow-sm">
                            LIVE EXECUTIVE INTELLIGENCE
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-slate-900 mb-6 drop-shadow-sm leading-[1.1]">
                        Lead From
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 ml-4 pb-2 block md:inline">
                            The Future.
                        </span>
                    </motion.h1>

                    {/* Subhead */}
                    <motion.p className="text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed bg-white/30 backdrop-blur-sm p-4 rounded-xl border border-white/50 shadow-sm">
                        Most dashboards report history. Akashic EIS predicts the quarter.
                        A real-time command center that integrates <span className="text-slate-900 font-medium">Finance</span>, <span className="text-slate-900 font-medium">Ops</span>, and <span className="text-slate-900 font-medium">Strategy</span>.
                    </motion.p>
                </motion.div>

                {/* Visual: Dashboard Layer - Animates from Bottom Teaser to Center Focus */}
                <motion.div
                    style={{
                        y: dashboardY,
                        opacity: dashboardOpacity,
                        rotateX: dashboardRotate,
                        scale: dashboardScale
                    }}
                    className="absolute z-40 w-full max-w-[1400px] mx-auto perspective-origin-center will-change-transform"
                >
                    {/* The Dashboard Card */}
                    <div className="relative aspect-[16/9] w-full bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 shadow-2xl overflow-hidden ring-1 ring-slate-900/5 origin-top">

                        {/* Glossy Reflection Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/90 via-transparent to-white/30 z-20 pointer-events-none" />

                        {/* Dashboard Header UI */}
                        <div className="h-12 border-b border-slate-200/50 flex items-center px-6 justify-between bg-white/60 backdrop-blur-xl z-10 relative">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-slate-300" />
                                <div className="w-3 h-3 rounded-full bg-slate-300" />
                                <div className="w-3 h-3 rounded-full bg-slate-300" />
                            </div>
                            <div className="text-[10px] text-slate-400 font-mono tracking-widest">AKASHIC // EIS // V.2.0</div>
                        </div>

                        {/* Dashboard Content Mockup */}
                        <div className="p-10 grid grid-cols-12 gap-8 h-full font-mono text-xs text-slate-500 relative z-10">
                            {/* Left Sidebar */}
                            <div className="col-span-2 border-r border-slate-200/50 pr-6 space-y-6">
                                <div className="h-8 bg-slate-200/50 w-full rounded-md" />
                                <div className="space-y-3">
                                    <div className="h-2 bg-slate-200/50 w-3/4 rounded" />
                                    <div className="h-2 bg-slate-200/50 w-1/2 rounded" />
                                    <div className="h-2 bg-slate-200/50 w-2/3 rounded" />
                                </div>
                            </div>

                            {/* Main Chart Area */}
                            <div className="col-span-7 flex flex-col gap-6">
                                <div className="flex justify-between items-center mb-2">
                                    <div className="text-slate-900 font-bold text-lg tracking-tight">Q3 FORECAST MODEL</div>
                                    <div className="text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 font-bold">+12.4% OFFSET</div>
                                </div>

                                {/* Big Chart */}
                                <div className="flex-1 relative flex items-end gap-4 pb-20 border-b border-l border-slate-100 pl-4">

                                    {/* Bars */}
                                    {["40%", "50%", "45%", "60%", "55%", "75%", "65%", "85%", "80%", "95%"].map((h, i) => (
                                        <div
                                            key={i}
                                            className="flex-1 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-sm relative group"
                                            style={{ height: h }}
                                        >
                                            <div className="absolute top-0 w-full h-[1px] bg-white/50" />
                                        </div>
                                    ))}

                                    {/* Overlay Curve */}
                                    <svg className="absolute inset-0 pointer-events-none overflow-visible w-full h-full text-blue-500">
                                        <path
                                            d="M 0 300 Q 300 200, 600 50"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                            className="drop-shadow-lg"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </div>
                            </div>

                            {/* Right Panel */}
                            <div className="col-span-3 border-l border-slate-200/50 pl-6 space-y-4">
                                <div className="p-4 bg-red-50/80 border border-red-100/50 rounded-xl shadow-sm backdrop-blur-sm">
                                    <div className="text-red-600 font-bold mb-2 flex items-center gap-2">
                                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" /> CRITICAL
                                    </div>
                                    <div className="h-2 bg-red-200/50 w-full rounded mb-1" />
                                    <div className="h-2 bg-red-200/50 w-2/3 rounded" />
                                </div>
                                <div className="p-4 bg-blue-50/80 border border-blue-100/50 rounded-xl shadow-sm backdrop-blur-sm">
                                    <div className="text-blue-600 font-bold mb-2 flex items-center gap-2">
                                        <span className="w-2 h-2 bg-blue-500 rounded-full" /> INSIGHT
                                    </div>
                                    <div className="h-2 bg-blue-200/50 w-full rounded mb-1" />
                                    <div className="h-2 bg-blue-200/50 w-3/4 rounded" />
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
