"use client";

import { motion } from "framer-motion";
import { CONTENT } from "@/lib/content";
import { ArrowRight, MapIcon, Search, Target } from "lucide-react";
import Link from "next/link";

export function DeliveryCTA() {
    const { cta } = CONTENT.deliveryUnified;

    return (
        <section className="relative py-40 bg-[#FDFDFD] overflow-hidden">
            {/* Background Texture: Very subtle grid */}
            <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(0,0,0,1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,1)_1px,transparent_1px)] bg-[size:100px_100px]" />

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                {/* Header Section */}
                <div className="text-center max-w-4xl mx-auto mb-28">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-blue-600 font-mono text-[10px] tracking-[0.4em] uppercase mb-8 block font-bold"
                    >
                        // The_Final_Destination
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="text-5xl md:text-7xl font-bold text-slate-900 mb-10 tracking-tighter"
                    >
                        {cta.header}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl text-slate-500 font-light max-w-3xl mx-auto leading-relaxed"
                    >
                        {cta.subheader}
                    </motion.p>
                </div>

                {/* The "Doric" Pillars Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">


                    {[cta.actions[1], cta.actions[0], cta.actions[2]].map((action, i) => {
                        const isPrimary = i === 1; // Middle one
                        return (
                            <motion.div
                                key={action.title}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                className={`relative flex flex-col p-12 rounded-[60px] border transition-all duration-700 ${isPrimary
                                    ? "bg-white border-[#D4AF37] shadow-[0_40px_100px_rgba(212,175,55,0.1)] py-16 lg:-translate-y-4"
                                    : "bg-white/50 backdrop-blur-3xl border-slate-100 hover:border-blue-200"
                                    }`}
                            >
                                {isPrimary && (
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-2 bg-[#D4AF37] text-white text-[10px] font-bold tracking-widest uppercase rounded-full">
                                        Primary Protocol
                                    </div>
                                )}

                                <div className="mb-10">
                                    {action.title.includes("Strategy") && <Target size={32} className={isPrimary ? "text-[#D4AF37]" : "text-blue-600"} />}
                                    {action.title.includes("Pedigree") && <Award size={32} className="text-slate-400" />}
                                    {action.title.includes("Process") && <MapIcon size={32} className="text-slate-400" />}
                                </div>

                                <h3 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">
                                    {action.title}
                                </h3>

                                <p className="text-slate-500 text-[15px] leading-relaxed mb-12 flex-1">
                                    {action.desc}
                                </p>

                                {action.button ? (
                                    <button className="flex items-center justify-center gap-3 w-full py-5 bg-slate-900 text-white rounded-full font-bold text-xs tracking-widest uppercase hover:bg-blue-600 transition-all group">
                                        {action.button}
                                        <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                                    </button>
                                ) : (
                                    <Link
                                        href="#"
                                        className="flex items-center gap-3 text-slate-900 font-bold text-xs tracking-widest uppercase hover:text-blue-600 transition-all group"
                                    >
                                        {action.link}
                                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                )}
                            </motion.div>
                        );
                    })}
                </div>

                {/* Modular Footer Label */}
                <div className="mt-40 text-center opacity-30">
                    <p className="font-mono text-[9px] tracking-[0.5em] text-slate-900 uppercase">
                        DHIRA_SYSTEM_OS_V4.2 // DELIVERY_MODULE_FINALIZED
                    </p>
                </div>
            </div>
        </section>
    );
}

// Internal icons helper since I used Award in implementation but forgot to import
function Award({ size, className }: { size: number, className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <circle cx="12" cy="8" r="7" />
            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
        </svg>
    );
}
