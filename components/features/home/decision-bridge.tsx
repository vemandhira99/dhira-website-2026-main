"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CONTENT } from "@/lib/content";

export function DecisionBridge() {
    const containerRef = useRef<HTMLDivElement>(null);
    const content = (CONTENT as any).akashicCore;

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const pathLength = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section
            ref={containerRef}
            className="w-full py-24 relative overflow-hidden bg-slate-50 noise-overlay"
        >
            {/* Bridge Background: Seamless Blending */}
            <div className="absolute inset-0 z-0">
                {/* Top: Precision Grid dissolving downward */}
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
                        backgroundSize: '32px 32px',
                        maskImage: 'linear-gradient(to bottom, black 10%, transparent 60%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 10%, transparent 60%)'
                    }}
                />

                {/* Bottom: Champagne Gold Aura bleeding upward */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(to top, rgba(212, 175, 55, 0.05) 10%, transparent 70%)',
                        opacity: 0.8
                    }}
                />

                {/* Aesthetic "Champagne Glow" Centerpiece */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] bg-dhira-gold/5 blur-[120px] rounded-full" />

                {/* Gradient transition smoothing */}
                <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white opacity-40" />

                {/* Posh Noise Texture */}
                <div className="absolute inset-0 opacity-[0.015] pointer-events-none">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
                </div>
            </div>

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
                <div className="flex flex-col items-center">

                    {/* The Connecting Thread */}
                    <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px h-full pointer-events-none">
                        <svg width="1" height="100%" className="h-full">
                            <motion.line
                                x1="0.5" y1="0" x2="0.5" y2="100%"
                                stroke="#E2E8F0"
                                strokeWidth="1"
                                strokeDasharray="4 4"
                            />
                            <motion.line
                                x1="0.5" y1="0" x2="0.5" y2="100%"
                                stroke="hsl(35, 90%, 60%)"
                                strokeWidth="1"
                                style={{ pathLength }}
                            />
                        </svg>
                    </div>

                    {/* Headline - Subtle & Elegant */}
                    <motion.div
                        className="text-center mb-24 max-w-3xl relative z-20"
                        style={{ opacity }}
                    >
                        <span className="text-[10px] font-bold text-dhira-gold uppercase tracking-[0.5em] mb-6 block">
                            The Cognitive Gap
                        </span>
                        <h2 className="text-4xl md:text-5xl font-heading text-slate-900 tracking-tight leading-tight">
                            {content.headline}
                        </h2>
                    </motion.div>

                    {/* Decision Nodes - Compact Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-5xl relative z-20">
                        {content.subHighlights.slice(0, 2).map((item: any, idx: number) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.2, duration: 0.8 }}
                                viewport={{ once: true }}
                                className="group relative"
                            >
                                <div className="absolute -left-6 top-0 bottom-0 w-px bg-slate-100 group-hover:bg-rose-500/30 transition-colors hidden md:block" />
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-4">
                                        <span className="text-[10px] font-mono text-slate-400">0{idx + 1}</span>
                                        <h3 className="text-xs font-bold text-slate-950 uppercase tracking-[0.2em]">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <p className="text-lg text-slate-900 font-normal leading-relaxed group-hover:text-dhira-gold transition-colors">
                                        {item.text}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Subtle Gradient Transition to next section */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#fdfcf4] to-transparent" />
        </section>
    );
}
