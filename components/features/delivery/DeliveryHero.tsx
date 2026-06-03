"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CONTENT } from "@/lib/content";

export function DeliveryHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

    return (
        <section
            ref={containerRef}
            id="fold-1"
            className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-50 noise-overlay"
        >
            {/* High-Fidelity Light Background Pattern */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(37,99,235,0.02)_0%,_transparent_50%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />

                {/* Subtle Neural Pulse (Light Mode) */}
                <motion.div
                    animate={{
                        opacity: [0.03, 0.08, 0.03],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-dhira-royal/5 rounded-full blur-[120px]"
                />
            </div>

            {/* Hybrid Visual Layer (Scroll-Linked) */}
            <motion.div
                style={{ y, opacity, scale }}
                className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
            >
                <div className="relative w-full max-w-6xl h-[600px]">
                    {/* Organic Neural Lattice (Left - Blue/Slate) */}
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-full flex items-center justify-center">
                        <svg className="w-full h-full text-blue-600/20">
                            {Array.from({ length: 20 }).map((_, i) => (
                                <motion.circle
                                    key={`node-${i}`}
                                    cx={20 + Math.random() * 60 + "%"}
                                    cy={20 + Math.random() * 60 + "%"}
                                    r={Math.random() * 3 + 1}
                                    className="fill-dhira-royal/40"
                                    animate={{
                                        opacity: [0.2, 0.6, 0.2],
                                        scale: [1, 1.5, 1]
                                    }}
                                    transition={{ duration: 3 + Math.random() * 4, repeat: Infinity }}
                                />
                            ))}
                            {/* Linking Filaments */}
                            <motion.path
                                d="M 30% 50% Q 50% 20% 70% 50% T 90% 50%"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="0.5"
                                strokeDasharray="10 20"
                                animate={{ strokeDashoffset: [0, -100] }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            />
                        </svg>
                    </div>

                    {/* DHIRA APERTURE / CRYSTALLIZATION LINK */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-slate-200 rounded-full flex items-center justify-center"
                    >
                        <div className="w-24 h-24 border border-dhira-royal/20 rounded-full animate-pulse" />
                        <div className="absolute w-full h-px bg-gradient-to-r from-dhira-royal/0 via-dhira-royal/50 to-dhira-royal/0" />
                        <div className="absolute h-full w-px bg-gradient-to-b from-dhira-royal/0 via-dhira-royal/50 to-dhira-royal/0" />
                    </motion.div>

                    {/* Structured Gold Monolith (Right) - Orthographic implied */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full flex items-center justify-center">
                        <motion.div
                            animate={{
                                rotateY: [0, 10, 0],
                                rotateX: [0, -5, 0],
                            }}
                            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                            className="relative w-48 h-80 bg-gradient-to-br from-dhira-gold/5 to-dhira-gold/20 border border-dhira-gold/30 rounded-sm shadow-[20px_40px_60px_rgba(212,175,55,0.1)] backdrop-blur-md"
                        >
                            {/* Inner Structure */}
                            <div className="absolute inset-4 border border-dhira-gold/20 flex flex-col justify-between p-4">
                                {Array.from({ length: 6 }).map((_, i) => (
                                    <div key={i} className="h-px bg-dhira-gold/30 w-full" />
                                ))}
                            </div>
                            {/* Glowing Core */}
                            <motion.div
                                animate={{ opacity: [0.3, 0.6, 0.3] }}
                                transition={{ duration: 5, repeat: Infinity }}
                                className="absolute inset-0 bg-dhira-gold/10"
                            />
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            {/* Content Layer */}
            <div className="relative z-20 w-full max-w-7xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                >
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="inline-block text-dhira-royal font-mono text-[10px] tracking-[0.6em] uppercase mb-8 font-bold"
                    >
                        Unified Delivery Protocol_
                    </motion.span>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading text-slate-900 tracking-tighter mb-12">
                        {CONTENT.deliveryUnified.hero.header.split(" ").map((word, i) => (
                            <span key={i} className="inline-block mr-[0.2em]">
                                {word === "Sovereign" ? (
                                    <span className="text-dhira-gold relative">
                                        {word}
                                        <motion.span
                                            initial={{ scaleX: 0 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
                                            className="absolute -bottom-2 left-0 w-full h-1 bg-dhira-gold/30 rounded-full origin-left"
                                        />
                                    </span>
                                ) : (
                                    word
                                )}
                            </span>
                        ))}
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-light mb-16">
                        {CONTENT.deliveryUnified.hero.subheader}
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                        <button className="px-12 py-5 bg-dhira-royal text-white font-bold tracking-[0.2em] uppercase text-xs rounded-full hover:bg-dhira-royal/90 transition-all shadow-xl shadow-dhira-royal/10 active:scale-95">
                            Explore The Engine
                        </button>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center">
                                <motion.div
                                    animate={{ y: [0, 8, 0] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="w-1.5 h-1.5 rounded-full bg-dhira-royal"
                                />
                            </div>
                            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate-400">Scroll to Initiate</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Industrial Grid Hint */}
            <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
                <div className="text-[10px] tracking-[0.5em] text-white">ORCHESTRATION_LAYER_01</div>
                <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent" />
            </div>

            {/* Bottom Glow */}
            <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#FDFDFD] to-transparent z-10" />
        </section>
    );
}
