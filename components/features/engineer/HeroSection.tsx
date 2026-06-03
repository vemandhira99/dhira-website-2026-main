"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CONTENT } from "@/lib/content";

export function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const monolithRotation = useTransform(scrollYProgress, [0, 1], [0, 15]);

    const { header, subheader, body } = CONTENT.engineer.hero;

    return (
        <section
            ref={containerRef}
            id="fold-1"
            className="relative h-screen min-h-[800px] bg-[#FDFDFD] overflow-hidden flex items-center justify-center pt-20"
        >
            {/* Background: Horizon Glow (Homepage style) */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(59,130,246,0.03)_0%,_transparent_70%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

            {/* Visual: Refined Gold Monolith (Light Mode) */}
            <motion.div
                style={{ rotateY: monolithRotation, opacity: 0.9 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 perspective-[1000px]"
            >
                <div className="relative w-[300px] h-[450px] md:w-[400px] md:h-[600px]">
                    {/* The Monolith Body - Premium Glassmorphism */}
                    <div className="absolute inset-0 bg-white/40 border border-slate-200/50 backdrop-blur-md rounded-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden">
                        {/* Internal Grid - Subtle Gold */}
                        <div className="absolute inset-0 grid grid-cols-4 grid-rows-6 gap-0.5 opacity-20">
                            {Array.from({ length: 24 }).map((_, i) => (
                                <div key={i} className="border-[0.5px] border-[#D4AF37]/30" />
                            ))}
                        </div>

                        {/* Intelligent Energy Pulses - DHIRA Blue (Homepage accent) */}
                        <motion.div className="absolute inset-0">
                            <motion.div
                                animate={{ top: ["-20%", "120%"] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 w-full h-20 bg-gradient-to-b from-transparent via-blue-500/10 to-transparent"
                            />
                            <motion.div
                                animate={{ top: ["-20%", "120%"] }}
                                transition={{ duration: 7, repeat: Infinity, ease: "linear", delay: 1 }}
                                className="absolute left-0 w-full h-[1px] bg-blue-400/30 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                            />
                        </motion.div>

                        {/* Gold Core Influence */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-blue-500/5" />
                    </div>

                    {/* Industrial Weight - Floating Outlines */}
                    <div className="absolute -inset-4 border border-slate-200/40 rounded-xl" />
                    <div className="absolute -inset-10 border border-slate-100/30 rounded-2xl" />
                </div>
            </motion.div>

            {/* Content Layer */}
            <motion.div
                style={{ y, opacity }}
                className="relative z-10 max-w-5xl mx-auto px-6 text-center"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <span className="inline-block py-1.5 px-4 rounded-full border border-blue-100 bg-blue-50/50 text-blue-600 text-[11px] font-bold tracking-[0.1em] uppercase mb-8 backdrop-blur-sm shadow-sm">
                        Engineering Pillar
                    </span>
                </motion.div>

                <motion.h1
                    className="text-6xl md:text-8xl font-bold text-slate-900 tracking-tighter mb-8 leading-[1]"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                >
                    {header.split(" ").map((word, i) => (
                        <span key={i} className="inline-block mr-4">
                            {word === "Infinite." ? (
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                                    {word}
                                </span>
                            ) : (
                                <span>{word}</span>
                            )}
                        </span>
                    ))}
                </motion.h1>

                <motion.p
                    className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed mb-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                >
                    {subheader}
                </motion.p>

                <motion.div
                    className="flex flex-col md:flex-row items-center justify-center gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                >
                    <p className="max-w-2xl text-base text-slate-400 text-center leading-relaxed font-normal italic">
                        {body}
                    </p>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
                >
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Scroll to Build</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-blue-600 via-blue-400 to-transparent" />
                </motion.div>
            </motion.div>

        </section>
    );
}
