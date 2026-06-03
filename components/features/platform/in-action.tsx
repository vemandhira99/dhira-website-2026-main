'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function AkashicInAction() {
    const sectionRef = useRef<HTMLElement>(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });

    // Transform scroll into a smooth jump-up animation
    const y = useTransform(scrollYProgress, [0, 0.3, 0.5], [100, 100, 0]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.5], [0, 0, 1]);
    const scale = useTransform(scrollYProgress, [0, 0.3, 0.5], [0.9, 0.9, 1]);

    useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', (latest) => {
            if (latest > 0.3 && !hasAnimated) {
                setHasAnimated(true);
            }
        });

        return () => unsubscribe();
    }, [scrollYProgress, hasAnimated]);

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen bg-[#FDFDFD] flex items-center justify-center overflow-hidden"
        >
            {/* Background Blend: Inherits Hero Surface (#FDFDFD) */}


            {/* Background Blend: Inherits Hero Surface (#FDFDFD) */}

            {/* Ambient Glows - Synced with Hero */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-blue-100/30 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-100/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Title - Always Visible for stability */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 mb-6 font-sans">
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                        <span className="text-[10px] font-mono text-slate-600 tracking-widest uppercase">
                            Visual Demo • Interface v1.0
                        </span>
                    </div>
                    <h2 className="text-4xl lg:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">
                        Akashic <span className="text-blue-600">in Action.</span>
                    </h2>
                    <p className="text-lg text-slate-500 mt-6 max-w-2xl mx-auto font-light leading-relaxed">
                        Experience the power of unified data intelligence in a surgical, executive-grade interface.
                    </p>
                </div>

                {/* Wireframe/Video Placeholder with Jump Animation */}
                <motion.div
                    style={{ y, opacity, scale }}
                    className="relative max-w-6xl mx-auto"
                >
                    {/* Main Wireframe Container - Glassmorphism Light */}
                    <div className="relative rounded-3xl border border-slate-200 bg-white/60 backdrop-blur-xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(37,99,235,0.1)]">
                        {/* Decorative Corner Accents */}
                        <div className="absolute top-0 left-0 w-24 h-24 border-l-2 border-t-2 border-blue-500/20 rounded-tl-3xl" />
                        <div className="absolute top-0 right-0 w-24 h-24 border-r-2 border-t-2 border-blue-500/20 rounded-tr-3xl" />
                        <div className="absolute bottom-0 left-0 w-24 h-24 border-l-2 border-b-2 border-blue-500/20 rounded-bl-3xl" />
                        <div className="absolute bottom-0 right-0 w-24 h-24 border-r-2 border-b-2 border-blue-500/20 rounded-br-3xl" />

                        {/* Placeholder Wireframe Content */}
                        <div className="aspect-video p-8 md:p-12 relative overflow-hidden">
                            {/* Inner Grid Background */}
                            <div className="absolute inset-0 bg-white/40 -z-10" />

                            <div className="grid grid-cols-3 gap-6 h-full">
                                {/* Left Panel - Analytics */}
                                <div className="space-y-4">
                                    <div className="h-8 bg-white border border-slate-200 rounded-lg shadow-sm animate-pulse" />
                                    <div className="h-40 bg-white border border-slate-200 rounded-xl shadow-sm relative overflow-hidden p-4">
                                        {/* Simulated Chart Lines */}
                                        <svg className="absolute inset-0 w-full h-full opacity-60">
                                            <polyline
                                                points="0,140 30,120 60,100 90,110 120,80 150,90 180,60 210,70 240,40"
                                                fill="none"
                                                stroke="#3b82f6"
                                                strokeWidth="2"
                                            />
                                            <polyline
                                                points="0,160 30,150 60,130 90,140 120,110 150,120 180,90 210,100 240,70"
                                                fill="none"
                                                stroke="#8b5cf6"
                                                strokeWidth="2"
                                            />
                                        </svg>
                                    </div>
                                    <div className="h-24 bg-white border border-slate-200 rounded-xl shadow-sm" />
                                </div>

                                {/* Center Panel - Dashboard */}
                                <div className="space-y-4">
                                    <div className="h-8 bg-gradient-to-r from-slate-200 to-transparent rounded border border-slate-200 animate-pulse delay-100" />
                                    <div className="grid grid-cols-2 gap-3">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div
                                                key={i}
                                                className="h-20 bg-white border border-slate-200 rounded-xl flex items-center justify-center shadow-sm"
                                            >
                                                <div className="text-2xl font-bold text-slate-300">
                                                    {i * 25}%
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="h-32 bg-white border border-slate-200 rounded-xl shadow-sm" />
                                </div>

                                {/* Right Panel - Data Flow */}
                                <div className="space-y-4">
                                    <div className="h-8 bg-gradient-to-r from-slate-200 to-transparent rounded border border-slate-200 animate-pulse delay-200" />
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <div
                                            key={i}
                                            className="h-10 bg-white border border-slate-200 rounded-lg flex items-center px-3 shadow-sm"
                                        >
                                            <div className="w-2 h-2 rounded-full bg-blue-500 mr-3 animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
                                            <div className="h-2 flex-1 bg-slate-100 rounded" />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Scanning Line Effect - Adjusted for Light */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent h-24 pointer-events-none"
                                animate={{
                                    y: ['0%', '100%', '0%'],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: 'linear',
                                }}
                            />
                        </div>

                        {/* Status Bar at Bottom - Light Theme */}
                        <div className="border-t border-slate-200 bg-white/80 backdrop-blur-sm px-6 py-3 flex items-center justify-between text-xs text-slate-500 font-medium">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-slate-700 font-semibold">Live Preview</span>
                                </div>
                                <span className="text-slate-300">|</span>
                                <span>Platform Demo</span>
                            </div>
                            <div className="flex items-center gap-2 font-mono">
                                <span className="text-blue-600 font-bold">AKASHIC</span>
                                <span className="text-slate-300">/</span>
                                <span className="text-slate-600">v2.0</span>
                            </div>
                        </div>
                    </div>

                    {/* Glow Effect - Adjusted for Light */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-3xl blur-2xl -z-10 opacity-60" />
                </motion.div>

                {/* Call to Action */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <p className="text-slate-500 text-sm mb-4 font-medium">Interactive platform demo coming soon</p>
                    <button className="px-8 py-3 bg-slate-900 text-white rounded-full font-semibold hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-slate-900/10 hover:shadow-blue-600/25 hover:scale-105">
                        Request Early Access
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
