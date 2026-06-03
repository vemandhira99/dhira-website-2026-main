"use client";

import { motion } from "framer-motion";
import { CONTENT } from "@/lib/content";
import { Shield, Zap, Award, BarChart3 } from "lucide-react";

const ICONS = [Shield, Zap, Award, BarChart3];

export function DeliveryAdvantage() {
    const { advantage } = CONTENT.deliveryUnified;

    return (
        <section className="relative py-32 bg-[#FDFDFD] overflow-hidden">
            <div className="relative z-10 max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-blue-600 font-mono text-[10px] tracking-[0.4em] uppercase mb-8 block font-bold"
                    >
                        // The_Institutional_Edge
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 tracking-tighter"
                    >
                        {advantage.header}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="text-lg md:text-xl text-slate-500 font-light leading-relaxed"
                    >
                        {advantage.subheader}
                    </motion.p>
                </div>

                {/* Grid of Obsidian Tiles */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {advantage.items.map((item, i) => {
                        const Icon = ICONS[i];
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                className="group relative p-12 bg-slate-900 border border-white/5 rounded-[40px] overflow-hidden shadow-2xl"
                            >
                                {/* Glassmorphism Background Layer */}
                                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xl z-0" />

                                <div className="relative z-10">
                                    <div className="mb-8 relative w-16 h-16">
                                        {/* Pulse Background */}
                                        <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/20 rounded-full blur-xl transition-all duration-700 scale-0 group-hover:scale-150" />

                                        <Icon
                                            size={48}
                                            strokeWidth={1}
                                            className="text-[#D4AF37] relative z-10 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-500 transition-colors"
                                        />
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-6 tracking-tight">
                                        {item.title}
                                    </h3>

                                    <p className="text-slate-400 text-[15px] leading-relaxed font-light">
                                        {item.desc}
                                    </p>
                                </div>

                                {/* Abstract Accent Glow */}
                                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/5 rounded-full blur-[60px] group-hover:bg-blue-500/10 transition-colors" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Transition Divider */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-slate-200 to-transparent" />
        </section>
    );
}
