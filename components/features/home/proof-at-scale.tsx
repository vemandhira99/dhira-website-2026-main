"use client";

import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { CONTENT } from "@/lib/content";
import { ArrowRight, Box, Shield, Zap, Globe } from "lucide-react";
import { useRef, useEffect, useState } from "react";

// --- Sub-Component: Metric Counter ---
const MetricCounter = ({ value, label }: { value: string; label: string }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [displayValue, setDisplayValue] = useState("0");

    useEffect(() => {
        if (!isInView) return;

        // Simple numeric extractor
        const numericPart = parseFloat(value.replace(/[^0-9.]/g, ''));
        const suffix = value.replace(/[0-9.]/g, '');

        if (isNaN(numericPart)) {
            setDisplayValue(value);
            return;
        }

        let start = 0;
        const end = numericPart;
        const duration = 2000;
        const startTime = performance.now();

        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Power easing
            const easedProgress = 1 - Math.pow(1 - progress, 4);
            const current = (easedProgress * end).toFixed(value.includes('.') ? 3 : 0);

            setDisplayValue(`${current}${suffix}`);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isInView, value]);

    return (
        <div ref={ref} className="flex flex-col gap-2">
            <span className="text-6xl md:text-7xl font-light text-slate-900 tracking-tighter tabular-nums">
                {displayValue}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-400">
                {label}
            </span>
        </div>
    );
};

// --- Sub-Component: Blueprint Background ---
const BlueprintBackground = () => (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
        <svg width="100%" height="100%" className="absolute inset-0">
            <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(221, 83%, 53%)" strokeWidth="0.5" />
                </pattern>
                <pattern id="innerGrid" width="8" height="8" patternUnits="userSpaceOnUse">
                    <path d="M 8 0 L 0 0 0 8" fill="none" stroke="hsl(221, 83%, 53%)" strokeWidth="0.2" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#innerGrid)" />
            <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Technical Callouts / Schematics */}
        <div className="absolute top-20 right-20 w-64 h-64 border border-dhira-royal rounded-full opacity-10 animate-[spin_20s_linear_infinite]" />
        <div className="absolute bottom-40 left-10 w-96 h-1 border-t border-dhira-gold opacity-10 rotate-12" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-dhira-royal rounded-[100%] opacity-5 scale-150 rotate-45" />
    </div>
);

export function ProofAtScale() {
    const data = (CONTENT as any).proofAtScale;
    const containerRef = useRef(null);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section ref={containerRef} className="w-full bg-slate-50 py-40 md:py-60 relative overflow-hidden noise-overlay">
            <BlueprintBackground />

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 relative z-10 w-full">

                {/* Header Section */}
                <div className="max-w-4xl mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4 mb-8"
                    >
                        <div className="w-12 h-[1px] bg-slate-200" />
                        <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-slate-400">
                            {data.eyebrow}
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        className="text-6xl md:text-8xl lg:text-8xl font-heading text-slate-900 tracking-tight leading-[0.95] mb-12"
                    >
                        {data.headline.split(' ').map((word: string, i: number) => (
                            <span key={i} className="inline-block mr-[0.2em] last:mr-0">
                                {word}
                            </span>
                        ))}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed max-w-2xl border-l border-slate-200 pl-8 ml-1"
                    >
                        {data.supportingLine}
                    </motion.p>
                </div>

                {/* Metrics Strip */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="w-full mb-40 border-y border-slate-100/80 bg-white/40 backdrop-blur-sm"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                        {data.metrics.map((metric: any, i: number) => (
                            <motion.div
                                key={i}
                                variants={fadeInUp}
                                className="py-16 md:py-20 px-8 flex justify-center md:justify-start"
                            >
                                <MetricCounter value={metric.value} label={metric.label} />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Content Grid (2x2) */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 border border-slate-200 mb-40 overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/5"
                >
                    {data.grid.map((item: any, i: number) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className="group bg-white p-12 md:p-16 flex flex-col items-start hover:bg-slate-50 transition-colors duration-700"
                        >
                            <div className="mb-10 p-4 border border-slate-100 rounded-sm group-hover:border-slate-300 transition-colors duration-500">
                                {i === 0 && <Shield className="w-6 h-6 text-slate-400 font-light" strokeWidth={1} />}
                                {i === 1 && <Zap className="w-6 h-6 text-slate-400 font-light" strokeWidth={1} />}
                                {i === 2 && <Box className="w-6 h-6 text-slate-400 font-light" strokeWidth={1} />}
                                {i === 3 && <Globe className="w-6 h-6 text-slate-400 font-light" strokeWidth={1} />}
                            </div>
                            <h3 className="text-3xl font-normal text-slate-950 mb-8 tracking-tight">
                                {item.title}
                            </h3>
                            <p className="text-lg text-slate-500 font-light leading-relaxed max-w-md">
                                {item.body}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Single Primary CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                    className="flex justify-center md:justify-start"
                >
                    <a
                        href={data.cta.href}
                        className="group relative px-10 py-5 bg-dhira-royal text-white rounded-full overflow-hidden transition-all duration-500 hover:pr-14 shadow-xl shadow-dhira-royal/20"
                    >
                        <span className="relative z-10 text-[11px] font-bold uppercase tracking-[0.3em]">
                            {data.cta.text}
                        </span>
                        <ArrowRight className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500" />

                        {/* Magnetic Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                    </a>
                </motion.div>
            </div>

            {/* Absolute Decorative Elements */}
            <div className="absolute top-1/4 -right-20 w-80 h-[1px] bg-slate-100 -rotate-45" />
            <div className="absolute bottom-1/4 -left-20 w-80 h-[1px] bg-slate-100 -rotate-45" />
        </section>
    );
}
