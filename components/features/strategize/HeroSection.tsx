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
    const mandalaRotation = useTransform(scrollYProgress, [0, 1], [0, 45]);

    const { title, subtitle, body } = CONTENT.strategize.hero;

    return (
        <section
            ref={containerRef}
            id="fold-1"
            className="relative h-screen min-h-[900px] bg-[#FDFDFD] overflow-hidden flex items-center justify-center"
        >
            {/* Background: Light Gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#ffffff_0%,_#f8fafc_70%)] opacity-80" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0),rgba(255,255,255,1)_90%)] z-10 pointer-events-none" />

            {/* 3D Mandala Layer (Gold Outlines on White) */}
            <motion.div
                style={{ rotate: mandalaRotation, opacity: 0.6 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
            >
                <div className="w-[800px] h-[800px] md:w-[1200px] md:h-[1200px] border border-[#D4AF37]/20 rounded-full flex items-center justify-center">
                    <div className="w-[80%] h-[80%] border border-[#D4AF37]/20 rounded-full flex items-center justify-center rotate-45">
                        <div className="w-[80%] h-[80%] border border-[#D4AF37]/20 rounded-full flex items-center justify-center rotate-[22.5deg]">
                            <div className="absolute inset-0 border border-[#D4AF37]/10 rotate-90 rounded-full" />
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Content Layer */}
            <motion.div
                style={{ y, opacity }}
                className="relative z-20 max-w-5xl mx-auto px-6 text-center"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <span className="inline-block py-1.5 px-4 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37] font-semibold text-[11px] tracking-[0.2em] uppercase mb-10 backdrop-blur-sm">
                        Strategize Pillar
                    </span>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl lg:text-8xl font-medium text-slate-900 tracking-tighter mb-8 leading-[1.05]"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                >
                    {title.split(" ").map((word, i) => (
                        <span key={i} className="inline-block mr-3 md:mr-5">
                            {word === "Sovereign" || word === "Intelligence." ? (
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#0099cc] font-semibold">
                                    {word}
                                </span>
                            ) : (
                                <span className="text-slate-900">{word}</span>
                            )}
                        </span>
                    ))}
                </motion.h1>

                <motion.p
                    className="text-lg md:text-2xl text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed mb-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                >
                    {subtitle}
                </motion.p>

                <motion.div
                    className="flex flex-col md:flex-row items-center justify-center gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                >
                    <p className="max-w-xl text-sm md:text-base text-slate-500 text-left md:text-center leading-relaxed font-mono">
                        {body}
                    </p>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Scroll to Command</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-slate-200 via-slate-400 to-slate-200" />
                </motion.div>
            </motion.div>

        </section>
    );
}
