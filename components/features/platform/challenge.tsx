"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
    X,
    Infinity as InfinityIcon,
    Puzzle,
    Users,
    Zap,
    BarChart3,
    ShieldCheck,
    Database,
    Layers,
    Activity,
    Brain,
    Shield
} from "lucide-react";

const CHALLENGES = [
    "A tangled web of separate tools for data integration, warehousing, BI, AI, and security.",
    "Soaring costs from multiple vendors and complex custom integrations.",
    "Lengthy project delays and slow time-to-insight.",
    "Persistent data silos that prevent a unified view of the business.",
    "Heavy reliance on numerous specialized teams to manage it all."
];

const ADVANTAGES = [
    {
        title: "True End-to-End Integration, Effortlessly",
        description: "Akashic provides a single, cohesive environment for your entire data lifecycle—eliminating silos from source to insight.",
        icon: InfinityIcon,
        gradient: "from-blue-500 to-cyan-400"
    },
    {
        title: "Modular Flexibility, Comprehensive Capabilities",
        description: "Start with specific Akashic modules and expand as your requirements evolve without monolithic burdens.",
        icon: Puzzle,
        gradient: "from-purple-500 to-indigo-400"
    },
    {
        title: "Designed for Business Users, Loved by Tech Teams",
        description: "Empower experts with Ask AI and self-service BI, freeing technical teams for high-value initiatives.",
        icon: Users,
        gradient: "from-amber-500 to-orange-400"
    },
    {
        title: "Faster Time to Value, Lower Total Cost",
        description: "Significantly reduce the time, cost, and skills needed to build enterprise data and AI solutions.",
        icon: Zap,
        gradient: "from-emerald-500 to-teal-400"
    },
    {
        title: "Built for Real Time Operations & Decisions",
        description: "Architected for continuous intelligence and immediate action, enabling true business agility.",
        icon: Activity,
        gradient: "from-rose-500 to-pink-400"
    },
    {
        title: "Reliable Data for Confident Decisions",
        description: "Integrated data quality and lineage ensure your insights are consistently accurate and auditable.",
        icon: ShieldCheck,
        gradient: "from-sky-500 to-blue-400"
    }
];

export default function AkashicChallenge() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const flowOpacity = useTransform(scrollYProgress, [0.4, 0.5], [0, 1]);
    const flowScaleY = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);

    return (
        <div ref={containerRef} className="bg-[#FDFDFD]">
            {/* 1. THE CHALLENGE (Chaos State) */}
            <section className="relative min-h-[80vh] flex items-center py-24 bg-[#f8fafc] overflow-hidden">
                {/* Background Noise Texture */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }}
                />

                <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Side: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-xs font-mono tracking-widest text-[#999] uppercase mb-4 block">The Critical Problem</span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-8">
                            Fragmented Data vs.<br />
                            <span className="text-slate-400 italic">Unified Intelligence</span>
                        </h2>
                        <p className="text-lg text-slate-500 mb-10 max-w-xl font-light leading-relaxed">
                            In today&apos;s data-driven landscape, achieving true clarity can feel like an uphill battle.
                            Many businesses struggle with common frustrations:
                        </p>
                        <ul className="space-y-6">
                            {CHALLENGES.map((point, i) => (
                                <motion.li
                                    key={i}
                                    className="flex items-start gap-4 group"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 * i }}
                                >
                                    <div className="mt-1.5 w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-slate-900 transition-colors duration-300">
                                        <X className="w-2.5 h-2.5 text-slate-600 group-hover:text-white transition-colors duration-300" strokeWidth={3} />
                                    </div>
                                    <span className="text-slate-600 font-normal leading-relaxed">{point}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Right Side: Tangled Web Visualization */}
                    <div className="relative h-[500px] w-full flex items-center justify-center">
                        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 500">
                            {/* Messy crisscrossing lines */}
                            {[...Array(8)].map((_, i) => (
                                <motion.path
                                    key={i}
                                    d={`M ${100 + Math.random() * 300} ${100 + Math.random() * 300} Q ${250 + (Math.random() - 0.5) * 200} ${250 + (Math.random() - 0.5) * 200} ${100 + Math.random() * 300} ${100 + Math.random() * 300}`}
                                    stroke="#e2e8f0"
                                    strokeWidth="1.5"
                                    strokeDasharray="4 4"
                                    fill="none"
                                    animate={{
                                        pathOffset: [0, 1],
                                        opacity: [0.2, 0.5, 0.2]
                                    }}
                                    transition={{
                                        duration: 3 + Math.random() * 5,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                />
                            ))}
                        </svg>

                        {/* Floating Icons */}
                        <div className="relative w-full h-full overflow-visible">
                            {[
                                { Icon: Database, pos: "top-[10%] left-[20%]", label: "Ingestion" },
                                { Icon: Activity, pos: "top-[20%] right-[15%]", label: "Real-time" },
                                { Icon: Brain, pos: "bottom-[20%] left-[10%]", label: "AI & ML" },
                                { Icon: BarChart3, pos: "top-[60%] right-[20%]", label: "Warehousing" },
                                { Icon: Shield, pos: "bottom-[10%] right-[40%]", label: "Security" },
                                { Icon: Layers, pos: "top-[45%] left-[50%]", label: "BI Layers" }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    className={`absolute ${item.pos} flex flex-col items-center gap-2`}
                                    animate={{
                                        y: [0, -15, 0],
                                        rotate: [-2, 2, -2]
                                    }}
                                    transition={{
                                        duration: 4 + i,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-400 group hover:text-rose-500 transition-colors duration-500">
                                        <item.Icon className="w-6 h-6" />
                                    </div>
                                    <span className="text-[10px] uppercase tracking-widest font-mono text-slate-400">{item.label}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Transition: Flow Line */}
            <div className="relative h-32 flex justify-center overflow-visible pointer-events-none">
                <motion.div
                    style={{ opacity: flowOpacity, scaleY: flowScaleY }}
                    className="w-[1px] h-full bg-gradient-to-b from-slate-200 via-blue-400 to-blue-600 origin-top"
                />
                <motion.div
                    style={{ opacity: flowOpacity }}
                    className="absolute bottom-0 w-3 h-3 rounded-full bg-blue-600 blur-[2px]"
                />
            </div>

            {/* 2. THE SOLUTION (The Akashic Advantage) */}
            <section className="relative py-24 bg-[#FDFDFD]">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-20 text-balance">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-xs font-mono tracking-widest text-blue-600 uppercase mb-4 block"
                        >
                            The Solution
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight"
                        >
                            The Akashic Advantage:<br />
                            <span className="text-blue-600">Unified and Efficient</span>
                        </motion.h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {ADVANTAGES.map((adv, i) => {
                            const Icon = adv.icon;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ delay: i * 0.1, duration: 0.6 }}
                                    whileHover={{
                                        scale: 1.02,
                                        borderColor: "rgba(59, 130, 246, 0.4)",
                                        boxShadow: "0 20px 40px -20px rgba(59, 130, 246, 0.15)"
                                    }}
                                    className="group relative p-8 rounded-[2.5rem] border border-slate-200/60 bg-white/70 backdrop-blur-xl shadow-sm transition-all duration-500 overflow-hidden"
                                >
                                    {/* Glass Ambient Layer */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${adv.gradient} p-3.5 mb-8 shadow-lg shadow-blue-500/10`}>
                                        <Icon className="w-full h-full text-white" strokeWidth={1.5} />
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight leading-snug">
                                        {adv.title}
                                    </h3>
                                    <p className="text-sm text-slate-500 leading-relaxed font-light">
                                        {adv.description}
                                    </p>

                                    {/* Hover Border Glow */}
                                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/10 rounded-[2.5rem] transition-colors duration-500" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}
