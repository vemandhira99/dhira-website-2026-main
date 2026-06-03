"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { CONTENT } from "@/lib/content";
import {
    GitMerge,
    TrendingUp,
    Zap,
    Radar,
    Swords,
    Shield,
    Fingerprint,
    MousePointer2,
    ArrowRight,
} from "lucide-react";

const iconMap: any = {
    GitMerge,
    TrendingUp,
    Zap,
    Radar,
    Swords,
    Shield,
    Fingerprint,
};

const modules = CONTENT.solutionOrbit.modules.map(m => ({
    ...m,
    icon: iconMap[m.iconKey]
}));

const colorMap: Record<string, { bg: string; text: string; border: string; glow: string }> = {
    blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200", glow: "#3B82F6" },
    violet: { bg: "bg-violet-50", text: "text-violet-600", border: "border-violet-200", glow: "#8B5CF6" },
    amber: { bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-200", glow: "#F59E0B" },
    emerald: { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-200", glow: "#10B981" },
    rose: { bg: "bg-rose-50", text: "text-rose-600", border: "border-rose-200", glow: "#F43F5E" },
    cyan: { bg: "bg-cyan-50", text: "text-cyan-600", border: "border-cyan-200", glow: "#06B6D4" },
    indigo: { bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-200", glow: "#6366F1" },
};

interface StreamParticle {
    moduleIdx: number;
    progress: number; // 0-1 from center to module
    speed: number;
    size: number;
    alpha: number;
}

export function SolutionOrbit() {
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [orbitAngle, setOrbitAngle] = useState(0);
    const orbitRadius = 280;
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Very slow orbit rotation
    useEffect(() => {
        const interval = setInterval(() => {
            setOrbitAngle((prev) => (prev + 0.04) % 360); // Very slow
        }, 100);
        return () => clearInterval(interval);
    }, []);

    // Simple particle streams - 7 paths from core to modules
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        const width = canvas.width = 1100;
        const height = canvas.height = 700;
        const cx = width / 2;
        const cy = height / 2;

        const particles: StreamParticle[] = [];

        // Crisp, intricate flow - many small dots
        const heroColorPalette = ['#93c5fd', '#60a5fa', '#3b82f6'];

        modules.forEach((module, moduleIdx) => {
            // HIGH PARTICLE COUNT for intricate dotted lines (50 per stream)
            for (let i = 0; i < 50; i++) {
                particles.push({
                    moduleIdx,
                    progress: i / 50, // Dense distribution
                    speed: 0.012 + Math.random() * 0.006, // Elegant, smooth speed (reduced from supercharged)
                    size: 1 + Math.random() * 0.5, // 1-1.5px - small, crisp dots
                    alpha: 0.8 + Math.random() * 0.2, // High visibility
                });
            }
        });

        function animate() {
            if (!ctx) return;
            ctx.clearRect(0, 0, width, height);

            // Update and draw particles
            particles.forEach(p => {
                // Advance particle
                p.progress += p.speed;
                if (p.progress > 1) {
                    p.progress = 0; // Loop back
                }

                const module = modules[p.moduleIdx];
                const moduleAngle = ((module.angle + orbitAngle * 0.1) * Math.PI) / 180;

                // Calculate position along straight path
                const targetR = orbitRadius * 0.92;
                const targetX = cx + Math.cos(moduleAngle) * targetR;
                const targetY = cy + Math.sin(moduleAngle) * targetR;

                const x = cx + (targetX - cx) * p.progress;
                const y = cy + (targetY - cy) * p.progress;

                // Draw crisp particle - no glow/blur
                const color = heroColorPalette[p.moduleIdx % heroColorPalette.length];
                ctx.fillStyle = color;
                ctx.globalAlpha = p.alpha * (p.progress * 0.2 + 0.8); // Stay bright, slight fade-in
                ctx.beginPath();
                ctx.arc(x, y, p.size, 0, Math.PI * 2);
                ctx.fill();

                // NO glow effect - keeps it crisp and elegant
            });

            requestAnimationFrame(animate);
        }

        const animId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animId);
        };
    }, [orbitAngle]);

    return (
        <section className="relative w-full min-h-screen bg-slate-50/50 overflow-hidden flex flex-col justify-center items-center pt-24 md:pt-32 pb-32">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: "radial-gradient(circle at center, rgba(59,130,246,0.02) 0%, transparent 70%)",
                }}
            />

            {/* Section Header - Compact spacing */}
            <div className="w-full max-w-4xl mx-auto px-6 text-center mb-12 z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200 shadow-sm mb-6">
                    <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
                    <span className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                        {CONTENT.solutionOrbit.header.badge}
                    </span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-slate-900 leading-[1.1] mb-6">
                    {CONTENT.solutionOrbit.header.titleStart} <span className="text-gradient" data-cursor-hover>{CONTENT.solutionOrbit.header.titleHighlight}</span> {CONTENT.solutionOrbit.header.titleEnd}
                </h2>
                <p className="text-xl md:text-2xl text-slate-900 font-semibold leading-tight max-w-2xl mx-auto tracking-tight mb-8" data-cursor-hover>
                    {CONTENT.solutionOrbit.header.description}
                </p>
                <div className="flex justify-center">
                    <button className="group pl-8 pr-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] hover:scale-[1.02] flex items-center gap-2">
                        {CONTENT.solutionOrbit.header.cta}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                </div>
            </div>

            {/* Orbit Container - Optimized to fit on screen */}
            <div className="relative w-full max-w-5xl mx-auto h-[600px] flex items-center justify-center mt-20">

                {/* Particle Canvas */}
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    style={{ zIndex: 1 }}
                />

                {/* Central AI Core */}
                <motion.div
                    className="absolute z-20 w-32 h-32 flex items-center justify-center"
                    style={{ left: "50%", top: "50%", x: "-50%", y: "-50%" }}
                    animate={{
                        scale: [1, 1.03, 1],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <div className="absolute inset-0 rounded-full border-2 border-blue-400/40 border-t-blue-500 animate-[spin_6s_linear_infinite]" />
                    <div className="absolute inset-2 rounded-full border border-indigo-400/30 border-b-indigo-500 animate-[spin_12s_linear_infinite_reverse]" />

                    <div className="w-24 h-24 rounded-full relative overflow-hidden shadow-[0_0_60px_-10px_rgba(59,130,246,0.8)] bg-slate-900 flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-700 to-slate-900 opacity-90" />
                        <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_30%_30%,_rgba(255,255,255,0.4),transparent_60%)]" />
                        <div className="absolute w-12 h-12 bg-white rounded-full blur-lg animate-pulse opacity-40" />

                        <div className="relative z-10 flex flex-col items-center">
                            <span className="text-white font-black text-sm tracking-[0.2em] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                                {CONTENT.solutionOrbit.centerLabel}
                            </span>
                            <div className="w-8 h-0.5 bg-blue-400 mt-1 rounded-full animate-pulse" />
                        </div>
                    </div>
                </motion.div>

                {/* Hover Hint - Only show when nothing is hovered */}
                <AnimatePresence>
                    {!hoveredId && (
                        <motion.div
                            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ delay: 1 }}
                        >
                            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 backdrop-blur-sm text-white text-xs font-medium shadow-lg">
                                <MousePointer2 className="w-3.5 h-3.5 animate-pulse" />
                                <span>Hover over modules to explore</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Orbiting Module Cards - Text Always Upright */}
                {modules.map((module, idx) => {
                    const colors = colorMap[module.color];
                    const Icon = module.icon;
                    const isHovered = hoveredId === module.id;
                    const isOtherHovered = hoveredId !== null && hoveredId !== module.id;

                    const currentAngle = (module.angle + orbitAngle * 0.1) % 360;
                    const angleRad = (currentAngle * Math.PI) / 180;
                    const x = orbitRadius * Math.cos(angleRad) - 95;
                    const y = orbitRadius * Math.sin(angleRad) - 35;

                    return (
                        <motion.div
                            key={module.id}
                            className="absolute z-30"
                            style={{
                                left: "50%",
                                top: "50%",
                                x: x,
                                y: y,
                            }}
                            onMouseEnter={() => setHoveredId(module.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            <motion.div
                                className={`w-[190px] bg-white/95 backdrop-blur-xl border-2 ${colors.border} shadow-lg rounded-2xl p-3.5 cursor-pointer`}
                                animate={{
                                    scale: isHovered ? 1.12 : 1,
                                    opacity: isOtherHovered ? 0.4 : 1,
                                    borderColor: isHovered ? colors.glow : undefined,
                                }}
                                transition={{
                                    scale: { duration: 0.3, ease: "easeOut" },
                                    opacity: { duration: 0.2 },
                                }}
                                whileHover={{
                                    boxShadow: `0 20px 60px -10px ${colors.glow}60`,
                                }}
                            >
                                <div className="flex items-center gap-2.5 mb-1.5">
                                    <div className={`w-8 h-8 rounded-xl ${colors.bg} flex items-center justify-center shrink-0`}>
                                        <Icon className={`w-4 h-4 ${colors.text}`} />
                                    </div>
                                    <h3 className="text-xs font-bold text-slate-900 leading-tight">
                                        {module.headline}
                                    </h3>
                                </div>

                                <AnimatePresence>
                                    {isHovered && (
                                        <motion.p
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.25 }}
                                            className="text-xs text-slate-500 leading-relaxed mt-2 overflow-hidden"
                                        >
                                            {module.subtext}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
