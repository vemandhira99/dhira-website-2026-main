"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Database, Brain, Shield, Code, FileText, Server, Zap, Lock, Globe, Cpu, Workflow, Network } from "lucide-react";

export function IntelligenceHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center bg-[#FDFDFD] overflow-hidden text-slate-900 pt-20">

            {/* 1. Dynamic Background Mesh */}
            <BackgroundMesh />

            <motion.div style={{ y, opacity }} className="relative z-10 flex flex-col items-center w-full max-w-7xl mx-auto px-4">

                {/* 2. Main Visual: High-Density Input Flow */}
                <div className="relative mb-8 flex items-center justify-center w-full h-[400px]">

                    {/* Central Brand */}
                    <div className="relative z-10 max-w-5xl mx-auto text-center px-4">

                        {/* Enterprise Badge */}
                        <motion.div
                            className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-sm mx-auto"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
                            <span className="text-xs font-semibold text-slate-700 tracking-wide uppercase">PURPOSE</span>
                        </motion.div>

                        <div className="relative">
                            <motion.h1
                                className="text-5xl md:text-7xl font-bold tracking-tighter text-center text-slate-900 relative max-w-5xl leading-[1.1] "
                                initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                transition={{ duration: 1, ease: "easeOut" }}
                            >
                                Harnessing data to make governance smarter, faster and more inclusive.
                            </motion.h1>
                            <motion.div
                                className="absolute -inset-10 bg-gradient-to-r from-blue-100 to-indigo-100 opacity-40 blur-[90px] rounded-full -z-10"
                                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
                                transition={{ duration: 5, repeat: Infinity }}
                            />
                        </div>
                    </div>

                    {/* Intelligence Streams (Left - Data & Infrastructure) */}
                    <RichStream direction="left" />

                    {/* Intelligence Streams (Right - AI & Insights) */}
                    <RichStream direction="right" />

                </div>

                {/* 3. Subtitle / Logic Line */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="text-center space-y-8 max-w-3xl px-6 relative z-30 mt-4 mx-auto"
                >
                    <p className="text-2xl md:text-3xl font-medium text-slate-700 leading-relaxed tracking-tight">
                        We help governments and mission-driven enterprises turn fragmented data into trusted, real-time decisions.
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
}

// ----------------------------------------------------------------------
// Background Mesh (Subtle Network)
// ----------------------------------------------------------------------
function BackgroundMesh() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Base Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>

            {/* Floating Nodes */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute bg-slate-200 rounded-full"
                    style={{
                        width: Math.random() * 4 + 2 + "px",
                        height: Math.random() * 4 + 2 + "px",
                        left: Math.random() * 100 + "%",
                        top: Math.random() * 100 + "%",
                    }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.2, 0.5, 0.2],
                    }}
                    transition={{
                        duration: Math.random() * 5 + 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: Math.random() * 5
                    }}
                />
            ))}
        </div>
    );
}


// ----------------------------------------------------------------------
// Rich Stream (Icons + Text)
// ----------------------------------------------------------------------
const LEFT_ICONS = [
    { icon: Database, label: "Raw Data", color: "text-blue-500", bg: "bg-blue-500" },
    { icon: Server, label: "Infrastructure", color: "text-slate-500", bg: "bg-slate-500" },
    { icon: Lock, label: "Security", color: "text-emerald-500", bg: "bg-emerald-500" },
    { icon: Globe, label: "Sources", color: "text-indigo-500", bg: "bg-indigo-500" },
    { icon: FileText, label: "Documents", color: "text-gray-500", bg: "bg-gray-500" },
    { icon: Network, label: "API", color: "text-violet-500", bg: "bg-violet-500" },
];

const RIGHT_ICONS = [
    { icon: Brain, label: "Models", color: "text-pink-500", bg: "bg-pink-500" },
    { icon: Zap, label: "Insights", color: "text-yellow-500", bg: "bg-yellow-500" },
    { icon: Shield, label: "Governance", color: "text-blue-600", bg: "bg-blue-600" },
    { icon: Code, label: "Algorithms", color: "text-cyan-500", bg: "bg-cyan-500" },
    { icon: Cpu, label: "Compute", color: "text-orange-500", bg: "bg-orange-500" },
    { icon: Workflow, label: "Automation", color: "text-purple-500", bg: "bg-purple-500" },
];

function RichStream({ direction }: { direction: "left" | "right" }) {
    const isLeft = direction === "left";
    const items = isLeft ? LEFT_ICONS : RIGHT_ICONS;

    return (
        <div className={`absolute top-1/2 -translate-y-1/2 ${isLeft ? "right-[55%] md:right-[60%]" : "left-[55%] md:left-[60%]"} w-[40%] h-[300px] pointer-events-none z-10 hidden md:block`}>
            {items.map((item, i) => (
                <StreamItem key={i} index={i} item={item} isLeft={isLeft} total={items.length} />
            ))}
        </div>
    );
}

function StreamItem({ index, item, isLeft, total }: { index: number, item: any, isLeft: boolean, total: number }) {
    const Icon = item.icon;
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    // Staggered delay based on index
    const delay = index * 0.8;
    const duration = 4; // Slower, more majestic flow

    // Spread vertically
    // We want a cone shape: wide at the source, narrow at the target
    const yStart = (index - total / 2) * 60; // Spread out at start
    const yEnd = (index - total / 2) * 10; // Converge at end

    // Movement
    // Start well off-center, move towards the center
    const xStart = isLeft ? -100 : 100; // Relative to the container
    const xEnd = isLeft ? 100 : -100; // Move into the logo

    return (
        <motion.div
            className={`absolute top-1/2 left-1/2 flex items-center gap-3 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
            initial={{
                x: xStart,
                y: yStart,
                opacity: 0,
                scale: 0.8
            }}
            animate={{
                x: xEnd,
                y: yEnd,
                opacity: [0, 1, 1, 0], // Fade in, stay visible, fade out near collision
                scale: [0.8, 1, 0.5] // Shrink as it absorbed
            }}
            transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut",
                repeatDelay: 0.5
            }}
        >
            {/* Icon Circle */}
            <div className={`w-10 h-10 rounded-xl bg-white shadow-lg border border-slate-100 flex items-center justify-center relative overflow-hidden`}>
                <div className={`absolute inset-0 opacity-10 ${item.bg}`}></div>
                <Icon size={18} className={item.color} />
            </div>

            {/* Label Badge */}
            <div className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-100 shadow-sm">
                <span className="text-xs font-semibold text-slate-600 whitespace-nowrap">{item.label}</span>
            </div>
        </motion.div>
    );
}
