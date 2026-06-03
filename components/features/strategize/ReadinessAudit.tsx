"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CONTENT } from "@/lib/content";

export function ReadinessAudit() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Keys updated to match new simplified content structure if needed, relying on 'any' cast if types strictly checked
    const content = CONTENT.strategize.readinessAudit as any;
    const { step, title, subtitle, strategicImperative, engineeringLogic, businessOutcome } = content;

    // MRI Scanning Bar Animation
    const scanBarY = useTransform(scrollYProgress, [0.2, 0.6], ["0%", "100%"]);

    return (
        <section
            id="fold-2"
            ref={containerRef}
            className="relative min-h-screen bg-[#FDFDFD] py-32 flex items-center justify-center overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Visual: Holographic MRI (Light Mode) - LEFT SIDE */}
                <div className="relative h-[500px] md:h-[600px] w-full bg-slate-50 border border-slate-200 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 group order-2 lg:order-1">
                    {/* Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

                    {/* 3D Tree Nodes Simulation */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-[300px] h-[400px]">
                            {/* Connector Lines */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                                <motion.path
                                    d="M150 50 L50 150 L100 250 M150 50 L250 150 L200 250 M150 50 L150 200"
                                    stroke="rgba(0,0,0,0.1)"
                                    strokeWidth="2"
                                    fill="none"
                                />
                            </svg>

                            {/* Nodes */}
                            {[
                                { x: 150, y: 50 }, { x: 50, y: 150 }, { x: 250, y: 150 },
                                { x: 100, y: 250 }, { x: 200, y: 250 }, { x: 150, y: 200 }
                            ].map((node, i) => (
                                <motion.div
                                    key={i}
                                    style={{ left: node.x, top: node.y }}
                                    className="absolute w-4 h-4 rounded-full -translate-x-1/2 -translate-y-1/2 bg-white border border-slate-300 shadow-sm z-10"
                                >
                                    <div className="absolute inset-0 bg-[#00E5FF] opacity-0 animate-[pulse_2s_infinite]" />
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Scanning Bar */}
                    <motion.div
                        style={{ top: scanBarY }}
                        className="absolute left-0 w-full h-[2px] bg-[#00E5FF] shadow-[0_0_20px_2px_rgba(0,229,255,0.3)] z-20"
                        transition={{ type: "tween", ease: "linear" }}
                    >
                        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-t from-[#00E5FF]/10 to-transparent" />
                    </motion.div>

                    {/* Overlay Diagnostics */}
                    <div className="absolute top-6 left-6 font-mono text-[10px] text-slate-400 font-medium bg-white/80 backdrop-blur px-3 py-2 rounded-lg border border-slate-100">
                        <div className="text-slate-900">SCAN_MODE: DEEP_TISSUE</div>
                        <div>TARGET: DATA_ECOSYSTEM</div>
                    </div>
                </div>

                {/* Content - RIGHT SIDE */}
                <div className="order-1 lg:order-2">
                    <div className="flex items-center gap-4 mb-8">
                        <span className="text-blue-600 font-bold text-xs tracking-widest uppercase bg-blue-50 px-3 py-1.5 rounded-full ring-1 ring-blue-100">
                            {step}
                        </span>
                        <div className="h-[1px] bg-slate-200 flex-1" />
                    </div>

                    <h2 className="text-4xl md:text-5xl font-medium text-slate-900 mb-6 leading-[1.1] tracking-tight">
                        {title}
                    </h2>

                    <p className="text-lg md:text-xl text-slate-600 mb-12 font-normal leading-relaxed">
                        {subtitle}
                    </p>

                    <div className="grid grid-cols-1 gap-10 mb-12">
                        <div>
                            <h3 className="text-xs font-bold text-slate-900 mb-3 uppercase tracking-widest flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-slate-900 rounded-full" />
                                The Strategic Imperative
                            </h3>
                            <p className="text-slate-600 text-sm leading-7 pl-4 border-l-2 border-slate-100">
                                {strategicImperative}
                            </p>
                        </div>
                        <div>
                            <h3 className="text-xs font-bold text-slate-900 mb-3 uppercase tracking-widest flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-[#00E5FF] rounded-full" />
                                The Engineering Logic
                            </h3>
                            <p className="text-slate-600 text-sm leading-7 pl-4 border-l-2 border-slate-100">
                                {engineeringLogic}
                            </p>
                        </div>
                    </div>

                    {/* Business Outcome Card (Light Mode) */}
                    <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-xl shadow-slate-200/40 relative overflow-hidden group hover:border-[#D4AF37]/30 transition-colors">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#D4AF37]" />
                        <h3 className="text-[#D4AF37] font-bold tracking-widest text-[10px] uppercase mb-4">
                            Business Outcome
                        </h3>
                        <p className="text-slate-800 text-lg font-medium leading-snug relative z-10">
                            {businessOutcome}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
