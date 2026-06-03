"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CONTENT } from "@/lib/content";
import { ArrowRight, AlertCircle, Layers, Fingerprint, Activity } from "lucide-react";

export function ProblemSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const content = CONTENT.problemSection;

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const lensRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-5, 0, 5]);
    const lensScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

    return (
        <section
            ref={containerRef}
            className="w-full min-h-screen flex items-center justify-center relative bg-slate-50 overflow-hidden py-24 noise-overlay"
        >
            {/* Ambient Background Elements */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none horizon-glow">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-dhira-gold/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-slate-200/50 rounded-full blur-[120px]" />

                {/* Precision Grid Layer */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
                        backgroundSize: '32px 32px'
                    }}
                />

                {/* Bottom Fade to Bridge */}
                <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-white to-transparent opacity-60" />
            </div>

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">

                    {/* Left: Narrative & Typography */}
                    <div className="lg:col-span-7 flex flex-col items-start text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-8"
                        >
                            <span className="w-10 h-px bg-rose-500" />
                            <span className="text-[10px] font-bold tracking-[0.5em] text-rose-600 uppercase">
                                {content.evidenceTitle}
                            </span>
                        </motion.div>

                        <motion.h2
                            className="text-6xl md:text-7xl lg:text-8xl font-heading tracking-tight text-slate-900 leading-[0.95] mb-12"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                        >
                            {content.headline.split('\n').map((line, i) => (
                                <span key={i} className={i === 1 ? "text-dhira-gold block mt-2" : "block opacity-90"}>
                                    {line}
                                </span>
                            ))}
                        </motion.h2>

                        <motion.p
                            className="text-xl md:text-2xl text-slate-600 font-light leading-relaxed mb-16 max-w-2xl"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            {content.paragraph}
                        </motion.p>

                        {/* Structural Diagnostics List */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full border-t border-slate-100 pt-12">
                            {content.evidencePoints.map((point, idx) => (
                                <motion.div
                                    key={idx}
                                    className="flex flex-col gap-3 group"
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 * idx }}
                                    viewport={{ once: true }}
                                >
                                    <div className="flex items-center gap-2">
                                        <div className="w-1 h-1 rounded-full bg-rose-500 group-hover:scale-150 transition-transform" />
                                        <span className="text-[9px] font-mono text-slate-400">0{idx + 1}</span>
                                    </div>
                                    <p className="text-sm text-slate-950 font-normal leading-relaxed group-hover:text-rose-600 transition-colors">
                                        {point}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right: The Fractured Lens Visual */}
                    <div className="lg:col-span-5 relative h-[600px] flex items-center justify-center">
                        <motion.div
                            style={{ rotate: lensRotate, scale: lensScale }}
                            className="relative w-full h-full flex items-center justify-center"
                        >
                            {/* Layered Glass Panels */}
                            <GlassPanel
                                delay={0}
                                className="absolute top-10 left-10 w-72 h-72 z-30"
                                icon={<AlertCircle className="w-4 h-4 text-rose-500" />}
                                label="DISCONNECTED SILOS"
                                value="Fragile Architecture"
                            />

                            <GlassPanel
                                delay={0.2}
                                className="absolute bottom-20 right-0 w-80 h-56 z-20"
                                icon={<Fingerprint className="w-4 h-4 text-slate-400" />}
                                label="RECONCILIATION GAP"
                                value="Manual Overhead"
                            />

                            <GlassPanel
                                delay={0.4}
                                className="absolute center-center w-64 h-80 z-10 translate-x-[-20%] translate-y-[-10%]"
                                icon={<Activity className="w-4 h-4 text-slate-500" />}
                                label="STATIC FEEDBACK"
                                value="Reactive Posture"
                            />

                            {/* Center Focal Point - High Precision */}
                            <motion.div
                                className="absolute z-40 w-48 h-48 rounded-full border border-rose-500/30 backdrop-blur-3xl overflow-hidden flex flex-col items-center justify-center text-center p-4"
                                initial={{ scale: 0.8, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                transition={{ type: "spring", damping: 15 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-tr from-dhira-gold/10 to-transparent pointer-events-none" />
                                <span className="text-[10px] font-bold tracking-widest text-dhira-gold mb-2">SYSTEM LOSS</span>
                                <span className="text-4xl font-light text-slate-900">-42%</span>
                                <span className="text-[9px] text-slate-500 mt-2 uppercase tracking-tight">Decisional Momentum</span>

                                {/* Scanning Line Effect */}
                                <motion.div
                                    className="absolute left-0 right-0 h-px bg-rose-500/40 z-50"
                                    animate={{ top: ["0%", "100%", "0%"] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                />
                            </motion.div>

                            {/* Infrastructure Base */}
                            <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20 pointer-events-none">
                                <svg width="100%" height="100%" viewBox="0 0 400 100" fill="none">
                                    <path d="M0 80C100 80 150 20 200 20C250 20 300 80 400 80" stroke="#000" strokeWidth="0.5" strokeDasharray="4 4" />
                                    <circle cx="200" cy="20" r="2" fill="#f43f5e" />
                                </svg>
                            </div>
                        </motion.div>

                        {/* Diagnostic Conclusion Overlay */}
                        <motion.div
                            className="absolute -bottom-10 left-0 right-0 lg:-left-20 lg:right-0 bg-white/40 backdrop-blur-xl border border-white/40 p-10 z-50 rounded-2xl shadow-2xl shadow-slate-200/50"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                        >
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-1">
                                    <p className="text-[8px] font-bold text-rose-500 uppercase tracking-[0.4em] mb-3">Diagnostic Conclusion</p>
                                    <h4 className="text-2xl font-light text-slate-950 leading-tight">
                                        {content.consequenceParagraph}
                                    </h4>
                                </div>
                                <div className="h-12 w-px bg-slate-200 hidden md:block" />
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Diagnostic Basis</p>
                                        <p className="text-[10px] text-slate-600 font-medium max-w-[180px] leading-tight">
                                            {content.credibilityLine}
                                        </p>
                                    </div>
                                    <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center bg-white shadow-sm">
                                        <ArrowRight className="w-4 h-4 text-slate-950" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function GlassPanel({ delay, className, icon, label, value }: { delay: number, className: string, icon: React.ReactNode, label: string, value: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay, duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            whileHover={{ y: -5, scale: 1.02 }}
            className={`
                bg-white/30 backdrop-blur-[8px] border border-white/50
                rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.04)]
                p-6 flex flex-col justify-between group cursor-default
                ${className}
            `}
        >
            <div className="flex items-start justify-between">
                <div className="p-2 rounded-lg bg-white/50 border border-white/80 shadow-sm border-b-[2px] border-b-slate-100">
                    {icon}
                </div>
                <div className="w-8 h-px bg-slate-200" />
            </div>

            <div>
                <span className="text-[9px] font-bold tracking-[0.3em] text-slate-400 uppercase mb-1 block">
                    {label}
                </span>
                <p className="text-base font-medium text-slate-950 group-hover:text-rose-600 transition-colors">
                    {value}
                </p>
            </div>

            {/* Micro-noise Texture */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
            </div>
        </motion.div>
    );
}
