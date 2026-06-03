"use client";

import { motion, useInView } from "framer-motion";
import { Activity, Zap, Globe, ChevronsRight } from "lucide-react";
import { useRef } from "react";
import { CONTENT } from "@/lib/content";

const icons = {
    Activity,
    Zap,
    Globe
};

// Speed Lines Component (Yellow Flash)
function SpeedLines({ isInView }: { isInView: boolean }) {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0B1121_100%)] z-10" />
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute h-px bg-gradient-to-r from-transparent via-dhira-gold/40 to-transparent"
                    style={{
                        top: `${(i + 1) * 5}%`,
                        width: `${Math.random() * 40 + 20}%`,
                        left: "-50%",
                    }}
                    animate={isInView ? { x: ["0%", "300%"] } : {}}
                    transition={{
                        duration: Math.random() * 0.3 + 0.2, // Faster
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 0.5,
                    }}
                />
            ))}
        </div>
    );
}

// Rail Track Component (Hot Core)
function RailTrack({ isInView }: { isInView: boolean }) {
    return (
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-16 flex items-center overflow-hidden">
            {/* The Rails */}
            <div className="absolute w-full h-px bg-slate-800 top-4"></div>
            <div className="absolute w-full h-px bg-slate-800 bottom-4"></div>

            {/* Cross Ties */}
            <div className="absolute inset-0 flex justify-between px-4 opacity-20">
                {[...Array(20)].map((_, i) => (
                    <div key={i} className="w-px h-full bg-slate-700 transform skew-x-12"></div>
                ))}
            </div>

            {/* Data Packet Pulse (Hot Gold) */}
            <motion.div
                className="absolute h-10 w-48 bg-gradient-to-r from-transparent via-dhira-gold/30 to-transparent blur-xl"
                animate={isInView ? { x: ["-100%", "400%"] } : {}}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            />
        </div>
    );
}

export default function VelocityTunnel() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-100px" });
    const content = CONTENT.velocityTunnel;

    return (
        <section
            ref={ref}
            className="relative w-full py-32 overflow-hidden bg-[#0B1121]"
        >
            {/* Background Grid Pattern (Navy) */}
            <div className="absolute inset-0 opacity-[0.1]" style={{
                backgroundImage: `linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
            }}></div>

            <SpeedLines isInView={isInView} />

            <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-20">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6 }}
                    className="mb-24 text-center relative z-20"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-dhira-royal/10 backdrop-blur-sm border border-dhira-royal/20 shadow-[0_0_15px_rgba(212,175,55,0.1)] mb-6">
                        <span className="flex h-2 w-2 rounded-full bg-dhira-gold animate-pulse shadow-[0_0_10px_rgba(212,175,55,0.8)]"></span>
                        <span className="text-xs font-bold tracking-widest text-dhira-gold uppercase" data-cursor-hover>
                            {content.badge}
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-7xl font-heading text-white mb-6 leading-[1.1]">
                        {content.headline.start} <span className="text-transparent bg-clip-text bg-gradient-to-r from-dhira-gold via-dhira-gold-light to-dhira-gold">{content.headline.highlight}</span>
                    </h2>
                    <p className="text-xl md:text-2xl text-slate-400 font-semibold leading-tight max-w-2xl mx-auto tracking-tight whitespace-pre-line">
                        {content.description}
                    </p>
                </motion.div>

                {/* The Track Container */}
                <div className="relative">
                    {/* Desktop Track Background */}
                    <div className="hidden md:block absolute top-[50%] left-0 right-0 -translate-y-[50%] z-0">
                        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-slate-700/50 to-transparent"></div>
                        {/* Moving Dash (Hot Yellow) */}
                        {isInView && (
                            <motion.div
                                className="absolute top-[-1px] left-0 h-[3px] w-32 bg-gradient-to-r from-transparent via-dhira-gold to-transparent blur-[3px]"
                                animate={{ left: ["0%", "100%"] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            />
                        )}
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative z-10">
                        {content.phases.map((phase, index) => {
                            const Icon = index === 0 ? Activity : (index === 1 ? Zap : Globe);
                            // NOTE: In a real dynamic scenario, we'd map string keys to components. 
                            // kept simple here for now, assuming order or adding an 'icon' key mapping if needed.
                            // Actually, let's just use the index for now as I removed the import of 'phases' constant.

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                    transition={{ duration: 0.5, delay: 0.2 + (index * 0.15) }}
                                    className={`group relative`}
                                >
                                    {/* Milestone Marker on Track */}
                                    <div className="hidden md:flex absolute -top-[52px] left-1/2 -translate-x-1/2 flex-col items-center">
                                        <div className={`w-3 h-3 rounded-full bg-slate-900 border border-slate-700 group-hover:bg-white group-hover:border-white transition-all duration-300 ${phase.glow} group-hover:shadow-[0_0_20px_rgba(255,255,255,0.6)]`}></div>
                                        <div className="h-8 w-px bg-gradient-to-b from-slate-700 to-transparent group-hover:from-white/50 transition-colors duration-300"></div>
                                    </div>

                                    {/* Card Box */}
                                    <div className={`
                            h-full p-8 rounded-2xl bg-[#0F172A]/80 backdrop-blur-sm border border-slate-800 
                            hover:bg-[#1E293B] transition-all duration-500
                            ${phase.border} hover:shadow-2xl hover:-translate-y-1
                        `}>
                                        {/* Inner Gradient Border Effect */}
                                        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${phase.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                        {/* Number & Icon Header */}
                                        <div className="flex items-center justify-between mb-8">
                                            <span className={`text-4xl font-bold font-mono text-slate-700 group-hover:text-white transition-colors duration-300`}>
                                                {phase.id}
                                            </span>
                                            <div className={`p-3 rounded-lg bg-[#0B1121] border border-slate-800 group-hover:border-slate-600 transition-colors duration-300 group-hover:scale-110 shadow-lg`}>
                                                <Icon className={`w-6 h-6 text-slate-500 ${phase.text} transition-colors duration-300`} />
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="space-y-4">
                                            <h4 className={`text-xs font-bold tracking-widest uppercase text-slate-500 ${phase.text} transition-colors`}>
                                                {phase.label}
                                            </h4>
                                            <h3 className="text-xl font-bold text-slate-100 group-hover:text-white transition-colors">
                                                {phase.title}
                                            </h3>
                                            <p className="text-slate-400 group-hover:text-slate-300 text-sm leading-relaxed transition-colors">
                                                {phase.body}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>

                {/* Bottom CTA Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 1 }}
                    className="mt-20 flex justify-center"
                >
                    <div className="flex items-center gap-2 text-slate-500 text-sm font-mono opacity-60">
                        <ChevronsRight className="w-4 h-4 animate-pulse text-dhira-gold" />
                        <span className="group-hover:text-dhira-gold transition-colors">{content.cta}</span>
                        <ChevronsRight className="w-4 h-4 animate-pulse text-dhira-gold" />
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
