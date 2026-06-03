"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";

// --- Custom High-Fidelity Schematic Icons ---

const StrategicIcon = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full stroke-current fill-none">
        <circle cx="50" cy="50" r="45" strokeWidth="0.5" strokeDasharray="2 4" className="text-slate-200" />
        <motion.path
            d="M50 15 L85 35 L85 65 L50 85 L15 65 L15 35 Z"
            strokeWidth="1.5"
            animate={{ strokeDashoffset: [0, 400], pathLength: [0, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        <path d="M50 15 L50 85 M15 35 L85 65 M15 65 L85 35" strokeWidth="0.5" className="text-slate-300" />
        <circle cx="50" cy="50" r="4" className="fill-slate-950" />
    </svg>
);

const EngineeringIcon = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full stroke-current fill-none">
        {[20, 40, 60].map((y, i) => (
            <motion.rect
                key={i}
                x="15" y={y} width="70" height="12"
                rx="2"
                strokeWidth="1"
                initial={{ opacity: 0.3 }}
                whileHover={{ opacity: 1, x: 20 }}
            />
        ))}
        <path d="M30 15 L30 85 M70 15 L70 85" strokeWidth="0.5" strokeDasharray="4 4" className="text-slate-300" />
        <motion.circle
            cx="30" cy="40" r="3"
            className="fill-slate-950"
            animate={{ cy: [20, 80, 20] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
    </svg>
);

const AcceleratorIcon = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full stroke-current fill-none">
        <motion.path
            d="M50 50 Q80 20 90 50 Q80 80 50 50 Q20 20 10 50 Q20 80 50 50"
            strokeWidth="1.5"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <circle cx="50" cy="50" r="10" strokeWidth="0.5" strokeDasharray="2 2" />
        <motion.path
            d="M10 50 H90"
            strokeWidth="2"
            strokeDasharray="1 10"
            animate={{ strokeDashoffset: [0, -100] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
    </svg>
);

const AISystemsIcon = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full stroke-current fill-none">
        {[0, 120, 240].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x = 50 + Math.cos(rad) * 30;
            const y = 50 + Math.sin(rad) * 30;
            return (
                <g key={i}>
                    <circle cx={x} cy={y} r="15" strokeWidth="1" />
                    <motion.circle
                        cx={x} cy={y} r="3"
                        className="fill-slate-950"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
                    />
                    <line x1="50" y1="50" x2={x} y2={y} strokeWidth="0.5" className="text-slate-300" />
                </g>
            );
        })}
        <circle cx="50" cy="50" r="5" strokeWidth="1" />
    </svg>
);

// --- Magnetic Button Component ---

function MagneticButton({ children, className, href }: { children: React.ReactNode, className: string, href: string }) {
    const ref = useRef<HTMLAnchorElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 15, stiffness: 150 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        x.set((clientX - centerX) * 0.3);
        y.set((clientY - centerY) * 0.3);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.a
            ref={ref}
            href={href}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: springX, y: springY }}
            className={className}
        >
            {children}
        </motion.a>
    );
}

// --- Main Component ---

export function IntelligentTransformation() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

    const pillars = [
        {
            id: "01",
            title: "Strategic Intelligence & Advisory",
            body: "We work with leadership teams to align strategy, data, and operating models — defining how intelligence should function across the organization before systems are built.",
            Icon: StrategicIcon,
        },
        {
            id: "02",
            title: "Bespoke Product & Platform Engineering",
            body: "We design and build intelligence-native platforms and products where decision context, governance, and execution are engineered into the foundation — not added later.",
            Icon: EngineeringIcon,
        },
        {
            id: "03",
            title: "Akashic as an Intelligence Accelerator",
            body: "Akashic can be deployed as a core platform or used to accelerate larger transformation initiatives — preserving decision context and organizational memory across systems.",
            Icon: AcceleratorIcon,
        },
        {
            id: "04",
            title: "Custom AI & Decision Systems",
            body: "We build domain-specific AI and decision systems grounded in real organizational context — enabling explainable reasoning, governed automation, and trustworthy outcomes.",
            Icon: AISystemsIcon,
        },
    ];

    return (
        <section ref={containerRef} className="w-full bg-slate-50 py-32 md:py-48 overflow-hidden relative noise-overlay">
            {/* Background Motion Trail */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <svg viewBox="0 0 1440 1000" className="w-full h-full opacity-[0.03]">
                    <motion.path
                        d="M-100 200 C 400 100, 800 400, 1500 200"
                        fill="none"
                        stroke="hsl(221, 83%, 53%)"
                        strokeWidth="1"
                        style={{ pathLength }}
                    />
                    <motion.path
                        d="M-100 800 C 400 900, 1000 600, 1500 800"
                        fill="none"
                        stroke="hsl(35, 90%, 60%)"
                        strokeWidth="1"
                        style={{ pathLength }}
                    />
                </svg>
            </div>

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
                <motion.div
                    style={{ opacity }}
                    className="flex flex-col items-start mb-32"
                >
                    <div className="flex items-center gap-4 mb-8">
                        <div className="h-[1px] w-12 bg-slate-950" />
                        <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-slate-950">
                            The Implementation layer
                        </span>
                    </div>

                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-heading text-slate-900 tracking-tight leading-[0.95] max-w-4xl mb-12">
                        Intelligent Transformation.<br />
                        <span className="text-slate-400">Delivered End-to-End.</span>
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end w-full">
                        <p className="lg:col-span-6 text-xl md:text-2xl text-slate-600 font-light leading-relaxed">
                            We solve the decision fragmentation problem through strategy, engineering, and intelligence platforms — not in isolation, but as one coherent system.
                        </p>
                        <div className="lg:col-span-6 flex flex-col gap-4 text-slate-900 font-medium text-lg lg:border-l lg:border-slate-100 lg:pl-12">
                            <p>DHIRA is not just a platform company. We are not just a consulting firm.</p>
                            <p className="text-slate-400 font-light">
                                We partner with organizations to design, build, and operationalize intelligence — from executive strategy to production systems.
                            </p>
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {pillars.map((pillar, idx) => (
                        <motion.div
                            key={pillar.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="group relative flex flex-col p-10 rounded-[32px] glass transition-all duration-700 hover:border-dhira-royal/30 hover:shadow-[0_40px_80px_-20px_rgba(15,23,42,0.08)] overflow-hidden"
                        >
                            {/* Glass subtle texture */}
                            <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

                            <div className="mb-12 w-20 h-20 text-slate-200 group-hover:text-slate-950 transition-colors duration-700">
                                <pillar.Icon />
                            </div>

                            <div className="mt-auto">
                                <div className="text-[10px] font-mono text-slate-300 mb-4 tracking-widest uppercase">
                                    [{pillar.id}] System Module
                                </div>

                                <h3 className="text-2xl font-light text-slate-950 mb-6 leading-tight group-hover:tracking-tight transition-all duration-500">
                                    {pillar.title}
                                </h3>

                                <p className="text-slate-500 font-light leading-relaxed text-sm group-hover:text-slate-700 transition-colors duration-500">
                                    {pillar.body}
                                </p>
                            </div>

                            {/* Hover highlight line */}
                            <motion.div
                                className="absolute bottom-0 left-0 h-[2px] bg-slate-950 w-0 group-hover:w-full transition-all duration-700 ease-in-out"
                            />
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mt-32 flex flex-col sm:flex-row items-center justify-center gap-12"
                >
                    <MagneticButton
                        href="/delivery"
                        className="group relative flex items-center gap-6"
                    >
                        <div className="flex flex-col items-end">
                            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-400 group-hover:text-slate-950 transition-colors">Start the Journey</span>
                            <span className="text-xl font-light text-slate-950">Explore How We Deliver</span>
                        </div>
                        <div className="w-16 h-16 rounded-full bg-dhira-royal flex items-center justify-center text-white transition-transform group-hover:rotate-45 group-hover:scale-110 shadow-lg shadow-dhira-royal/20">
                            <ArrowRight strokeWidth={1} />
                        </div>
                    </MagneticButton>

                    <div className="h-12 w-[1px] bg-slate-100 hidden sm:block" />

                    <MagneticButton
                        href="/contact"
                        className="group relative flex items-center gap-6"
                    >
                        <div className="w-16 h-16 rounded-full border border-slate-200 flex items-center justify-center text-slate-950 transition-all group-hover:bg-slate-50 group-hover:border-slate-950">
                            <span className="text-lg font-light">→</span>
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-400 group-hover:text-slate-950 transition-colors">Direct Interface</span>
                            <span className="text-xl font-light text-slate-950">Talk to Our Team</span>
                        </div>
                    </MagneticButton>
                </motion.div>
            </div>
        </section>
    );
}
