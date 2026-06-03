"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
import { ArrowRight, FileCode, TrendingUp, BarChart3, Percent, DollarSign, Activity, Target, Clock, Shield, Brain, type LucideIcon } from "lucide-react";
import Image from "next/image";


// Chaos stream interface - wobbly messy lines
interface ChaosStream {
    id: number;
    y: number;
    duration: number;
    delay: number;
    amplitude: number;
    thickness: number;
    opacity: number;
    color: string;
}

// Order particle interface
interface OrderParticle {
    id: number;
    y: number;
    duration: number;
    delay: number;
}

// KPI interface
interface KPI {
    id: number;
    icon: LucideIcon;
    label: string;
    value: string;
    color: string;
}

const EXECUTIVE_KPIS: KPI[] = [
    { id: 0, icon: TrendingUp, label: "Revenue Growth", value: "+32%", color: "text-emerald-600" },
    { id: 1, icon: DollarSign, label: "ARR", value: "$24M", color: "text-blue-600" },
    { id: 2, icon: Percent, label: "Operating Margin", value: "41%", color: "text-indigo-600" },
    { id: 3, icon: BarChart3, label: "Market Share", value: "+18%", color: "text-blue-600" },
    { id: 4, icon: Activity, label: "Cost Savings", value: "$8.2M", color: "text-rose-600" },
    { id: 5, icon: Target, label: "Strategic Goals", value: "92%", color: "text-sky-600" },
    { id: 6, icon: Clock, label: "Time to Market", value: "-40%", color: "text-violet-600" },
    { id: 7, icon: Shield, label: "Retention Rate", value: "96%", color: "text-amber-600" },
];

// Akashic Mandala-Tech Hybrid Logo 
export function AkashicMandalaTechLogo() {
    return (
        <div className="flex flex-col items-center mb-0">
            {/* 1. Brand Title - TOP */}
            <h2 className="text-2xl md:text-3xl font-normal tracking-[0.3em] text-slate-900 uppercase font-mono mb-1">
                Akashic
            </h2>

            {/* 2. Status Badge */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50/80 backdrop-blur-sm border border-slate-100 shadow-sm z-20 relative">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-dhira-royal opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-dhira-royal"></span>
                </span>
                <span className="text-[10px] font-bold tracking-[0.1em] text-slate-500 uppercase font-mono">
                    In Real-Time
                </span>
            </div>

            {/* 3. Logo Image - BOTTOM */}
            <div className="relative w-[150px] h-[150px] mt-[-10px] flex items-center justify-center group select-none z-10">
                {/* Main Container */}
                <div className="relative w-full h-full flex items-center justify-center scale-[1.65]">
                    <Image
                        src="/assets/akashic-logo.png"
                        alt="Akashic Logic"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>

                {/* The Lens (Center Divider) - Anchored to Logo Bottom */}
                <div className="absolute left-1/2 bottom-0 w-[3px] h-[100vh] -translate-x-1/2 translate-y-[calc(100%+45px)] pointer-events-none z-0">
                    <div
                        className="absolute inset-0 bg-gradient-to-b from-transparent via-dhira-royal to-transparent opacity-100"
                        style={{
                            boxShadow: '0 0 25px rgba(37,99,235,0.8), 0 0 50px rgba(37,99,235,0.3)'
                        }}
                    />
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-300 to-transparent"
                        animate={{
                            opacity: [0.4, 0.8, 0.4],
                            scaleX: [1, 3, 1]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </div>
            </div>
        </div>
    );
}

export function AkashicHero() {
    const [isMobile, setIsMobile] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [activeKPI, setActiveKPI] = useState<number | null>(null);
    const [kpiPosition, setKpiPosition] = useState({ x: 70, y: 50 });

    // Generate chaos streams - Optimized count for performance + Multi-colored sources
    const chaosStreams = useMemo<ChaosStream[]>(() => {
        const colors = [
            'rgba(148,163,184', // Slate (Default)
            'rgba(168,162,158', // Stone
            'rgba(212,212,216', // Zinc
            'rgba(180,83,9',    // Amber-700
            'rgba(185,28,28',   // Red-700
            'rgba(67,56,202',   // Indigo-700
        ];
        return Array.from({ length: 20 }, (_, i) => ({
            id: i,
            y: 30 + Math.random() * 40, // Cluster in the center-left (30-70% range)
            duration: 3 + Math.random() * 5,
            delay: Math.random() * 5,
            amplitude: 8 + Math.random() * 12,
            thickness: 1.5 + Math.random() * 2,
            opacity: 0.3 + Math.random() * 0.4,
            color: colors[i % colors.length]
        }));
    }, []);

    // Generate order particles - Optimized count
    const orderParticles = useMemo<OrderParticle[]>(() => {
        return Array.from({ length: 12 }, (_, i) => ({
            id: i,
            y: 10 + (i / 12) * 80,
            duration: 3.5 + Math.random() * 3,
            delay: Math.random() * 4,
        }));
    }, []);

    useEffect(() => {
        setMounted(true);
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // KPI cycling
    useEffect(() => {
        if (!mounted || isMobile) return;

        const cycleKPI = () => {
            setKpiPosition({
                x: 72 + Math.random() * 10, // Near the title but safe from overlap and cropping
                y: 20 + Math.random() * 60  // Centered vertical spread
            });
            setActiveKPI(Math.floor(Math.random() * EXECUTIVE_KPIS.length));

            setTimeout(() => {
                setActiveKPI(null);
            }, 2200);
        };

        const initialTimeout = setTimeout(cycleKPI, 1500);
        const interval = setInterval(cycleKPI, 2800);

        return () => {
            clearTimeout(initialTimeout);
            clearInterval(interval);
        };
    }, [mounted, isMobile]);

    return (
        <section className="relative h-screen w-full bg-slate-50 flex flex-col items-center justify-center overflow-hidden noise-overlay">
            {/* Background Atmosphere */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-dhira-royal/5 blur-[150px] rounded-full" />

            {/* LEFT SIDE: Chaos Backdrop - Localized fabric tint focused on center */}
            <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden pointer-events-none z-0">
                {/* Fabric Texture Plate with complex masking */}
                <div
                    className="absolute inset-0 opacity-[0.12]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                        maskImage: 'linear-gradient(to bottom, transparent 15%, black 40%, black 60%, transparent 85%), linear-gradient(to right, black 30%, transparent 80%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, transparent 15%, black 40%, black 60%, transparent 85%), linear-gradient(to right, black 30%, transparent 80%)',
                        maskComposite: 'intersect',
                        WebkitMaskComposite: 'source-in'
                    }}
                />

                {/* Localized gray fog for depth */}
                <div
                    className="absolute top-1/2 right-0 -translate-y-1/2 w-full h-[80%] bg-slate-900/[0.03] blur-[120px] rounded-full"
                />
            </div>

            {/* Animation Container with Vignette */}
            {mounted && (
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        maskImage: 'radial-gradient(ellipse 85% 75% at 50% 50%, black 20%, transparent 70%)',
                        WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 50%, black 20%, transparent 70%)'
                    }}
                >
                    {!isMobile ? (
                        <>
                            {/* Left layer: CHAOS - Dotted, Wobbly, Unpredictable */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)'
                                }}
                            >
                                {chaosStreams.map((stream) => (
                                    <div key={`chaos-container-${stream.id}`} className="absolute inset-0">
                                        <ErraticChaosStream stream={stream} />
                                    </div>
                                ))}

                                {/* Digital Cataract: Floating Debris / Data Dust */}
                                {mounted && Array.from({ length: 8 }).map((_, i) => (
                                    <motion.div
                                        key={`debris-${i}`}
                                        className="absolute w-1 h-3 bg-slate-400/20"
                                        animate={{
                                            y: [Math.random() * 100 + "%", (Math.random() * 50 - 25) + "%"],
                                            x: [(Math.random() * 10 - 5) + "%", (Math.random() * 10 - 5) + "%"],
                                            opacity: [0, 0.4, 0],
                                            rotate: [0, 45, 90]
                                        }}
                                        transition={{
                                            duration: 5 + Math.random() * 5,
                                            repeat: Infinity,
                                            ease: "linear",
                                            delay: Math.random() * 5
                                        }}
                                        style={{
                                            left: `${Math.random() * 50}%`,
                                            top: `${Math.random() * 100}%`,
                                            filter: 'blur(1px)'
                                        }}
                                    />
                                ))}

                                {/* Tangled Mesh */}
                                <div className="absolute top-[20%] left-[5%] w-[40%] h-[60%] opacity-[0.2] rotate-6 pointer-events-none">
                                    <svg viewBox="0 0 100 100" className="w-full h-full text-slate-400">
                                        <g style={{ filter: 'blur(0.5px)' }}>
                                            <path
                                                d="M10,20 C15,10 40,30 20,50 C10,70 50,90 80,60 C90,40 60,10 30,30 S10,80 40,90 S70,10 90,40"
                                                fill="none" stroke="currentColor" strokeWidth="0.3" strokeDasharray="1 2"
                                            />
                                            <path
                                                d="M5,50 Q25,5 45,50 T85,50 M15,40 Q35,-5 55,40 T95,40"
                                                fill="none" stroke="currentColor" strokeWidth="0.2" opacity="0.5"
                                            />
                                            <path
                                                d="M10,10 L90,90 M10,90 L90,10 M50,0 L50,100 M0,50 L100,50"
                                                fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="5 5" opacity="0.3"
                                            />
                                        </g>
                                    </svg>
                                </div>
                            </div>

                            {/* Right layer: ORDER - Clean, Smooth, Consistent Wave */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)'
                                }}
                            >
                                {/* Single Golden Order Wave */}
                                <GoldenOrderWave />
                            </div>
                        </>
                    ) : (
                        <MatrixRain />
                    )}
                </div>
            )}

            {/* The Lens (Center Divider) - Moved into Logo Component for better anchoring */}

            {/* SEPARATE LAYER: Executive KPI Popups */}
            {mounted && !isMobile && (
                <div className="absolute inset-0 z-40 pointer-events-none overflow-hidden">
                    <AnimatePresence>
                        {activeKPI !== null && (
                            <ExecutiveKPI
                                kpi={EXECUTIVE_KPIS[activeKPI]}
                                position={kpiPosition}
                            />
                        )}
                    </AnimatePresence>
                </div>
            )}

            {/* Content */}
            <div className="relative z-50 flex flex-col items-center text-center max-w-6xl mx-auto px-4">
                <AkashicMandalaTechLogo />

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-7xl lg:text-[6rem] font-heading text-slate-900 mb-8 leading-[1.05]"
                >
                    Data at the Speed of{" "}
                    <span
                        className="relative inline-block"
                        style={{
                            background: 'linear-gradient(135deg, hsl(221, 83%, 53%) 0%, #3b82f6 50%, #60a5fa 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}
                    >
                        Decision
                        <motion.span
                            className="absolute -bottom-2 left-0 right-0 h-2 bg-dhira-royal/40 rounded-full blur-[2px]"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 1, delay: 1 }}
                        />
                    </span>
                    <span>.</span>
                </motion.h1>

                {/* Subheader */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-2xl text-slate-500 font-medium max-w-3xl text-center leading-relaxed mb-12 tracking-tight"
                >
                    Eliminate the lag. One seamless engine that governs<br className="hidden md:block" />
                    and delivers answers the moment your data arrives.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center gap-4"
                >
                    <button
                        className="group px-10 py-4 rounded-full bg-dhira-royal hover:bg-dhira-royal/90 text-white font-bold text-base transition-all duration-300 flex items-center gap-3 shadow-[0_10px_30px_-5px_rgba(37,99,235,0.4)] hover:shadow-xl hover:scale-[1.02]"
                    >
                        Book Demo
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="group px-10 py-4 rounded-full border-2 border-slate-900 bg-transparent text-slate-900 font-bold text-base hover:bg-slate-900 hover:text-white transition-all duration-300 flex items-center gap-3 hover:scale-[1.02]">
                        <FileCode className="w-4 h-4" />
                        Architecture
                    </button>
                </motion.div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        </section>
    );
}

// Erratic Chaos Stream - Visible, Wobbly, Multi-colored
function ErraticChaosStream({ stream }: { stream: ChaosStream }) {
    const wobblePattern = useMemo(() => {
        const points = [];
        const numPoints = 12; // Fewer points for sharper wobbles
        for (let i = 0; i < numPoints; i++) {
            points.push((Math.random() - 0.5) * stream.amplitude * 3);
        }
        return points;
    }, [stream.amplitude]);

    return (
        <motion.div
            className="absolute"
            style={{
                top: `${stream.y}%`,
                left: '-10%',
                width: '30%',
                height: '4px',
                background: `linear-gradient(90deg, transparent, ${stream.color}, 0.8), ${stream.color}, 0.8), transparent)`,
                filter: 'blur(1px)',
            }}
            animate={{
                left: ['-10%', '65%'],
                y: wobblePattern,
                opacity: [0, 1, 0],
            }}
            transition={{
                duration: stream.duration,
                repeat: Infinity,
                delay: stream.delay,
                ease: 'linear',
            }}
        />
    );
}

// Golden Order Wave - Calm, Consistent Liquid Sine Wave
function GoldenOrderWave() {
    return (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            {/* Liquid Flow SVG Container */}
            <svg
                className="absolute left-[30%] w-[100%] h-64 opacity-90"
                viewBox="0 0 800 200"
                preserveAspectRatio="none"
            >
                <defs>
                    <linearGradient id="gold-flow" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
                        <stop offset="15%" stopColor="#D4AF37" stopOpacity="0.9" />
                        <stop offset="85%" stopColor="#D4AF37" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                    </linearGradient>
                    <filter id="gold-glow">
                        <feGaussianBlur stdDeviation="5" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                </defs>

                {/* Layered Water Streams - Enhanced width and fluidity */}
                {[0, 1, 2, 3].map((i) => (
                    <motion.path
                        key={i}
                        fill="none"
                        stroke="url(#gold-flow)"
                        strokeWidth={i === 0 ? "5" : "2.5"}
                        filter="url(#gold-glow)"
                        animate={{
                            d: [
                                `M 0 100 Q 150 ${80 + i * 15}, 300 100 T 600 100 T 900 100`,
                                `M 0 100 Q 150 ${120 - i * 15}, 300 100 T 600 100 T 900 100`,
                                `M 0 100 Q 150 ${80 + i * 15}, 300 100 T 600 100 T 900 100`,
                            ]
                        }}
                        transition={{
                            duration: 6 + i * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.8
                        }}
                        style={{
                            opacity: 0.2 + (i * 0.15)
                        }}
                    />
                ))}
            </svg>
        </div>
    );
}

// Executive KPI Component
function ExecutiveKPI({ kpi, position }: { kpi: KPI; position: { x: number; y: number } }) {
    const Icon = kpi.icon;

    return (
        <motion.div
            className="absolute z-60 pointer-events-none"
            style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                transform: 'translate(-50%, -50%)'
            }}
            initial={{ opacity: 0, scale: 0.6, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: -8 }}
            transition={{
                duration: 0.5,
                ease: [0.34, 1.56, 0.64, 1]
            }}
        >
            <div
                className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-white/10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]"
            >
                <div className={`p-3 rounded-xl bg-white/5 ${kpi.color}`}>
                    <Icon className="w-6 h-6" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col items-start">
                    <span className="text-[11px] uppercase tracking-widest text-slate-400 font-bold mb-0.5">{kpi.label}</span>
                    <span className="text-2xl font-bold text-white">{kpi.value}</span>
                </div>
            </div>
        </motion.div>
    );
}

// Mobile Matrix Rain
function MatrixRain() {
    const drops = useMemo(() => {
        return Array.from({ length: 30 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            delay: Math.random() * 3,
            duration: 2 + Math.random() * 2,
            size: 1 + Math.random() * 2,
        }));
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden">
            {drops.map((drop) => (
                <motion.div
                    key={drop.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${drop.x}%`,
                        width: `${drop.size}px`,
                        height: '40px',
                        background: 'linear-gradient(to bottom, rgba(59,130,246,0.8), rgba(59,130,246,0) 100%)',
                        boxShadow: '0 0 10px rgba(59,130,246,0.5)',
                    }}
                    initial={{ top: '-5%' }}
                    animate={{
                        top: ['-5%', '105%'],
                    }}
                    transition={{
                        duration: drop.duration,
                        repeat: Infinity,
                        delay: drop.delay,
                        ease: 'linear',
                    }}
                />
            ))}
        </div>
    );
}
