"use client";

import { motion } from "framer-motion";
import { Database, BrainCircuit, CheckCircle2, Zap } from "lucide-react";

export function Solution() {
    return (
        <section className="py-32 bg-[#F9FAFB] text-slate-900 overflow-hidden relative border-y border-slate-200/50">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

            <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center">

                {/* Headline */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-24"
                >
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-slate-900">
                        Your Business. <span className="text-blue-600">Live.</span>
                    </h2>
                    <p className="text-slate-500 text-lg">From raw data to instant action in milliseconds.</p>
                </motion.div>

                {/* The Pulse Monitor Animation - Light Mode */}
                <div className="w-full max-w-5xl relative">
                    {/* Connecting Line Trail */}
                    <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-200 -translate-y-1/2 overflow-hidden">
                        <motion.div
                            className="w-[200px] h-full bg-gradient-to-r from-transparent via-blue-500 to-transparent absolute top-0"
                            animate={{ left: ["-20%", "120%"] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />
                    </div>

                    <div className="grid md:grid-cols-3 gap-12 relative">

                        {/* 1. Raw Data Feeds */}
                        <motion.div
                            className="flex flex-col items-center gap-6"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="relative">
                                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-lg z-10 relative">
                                    <Database className="w-10 h-10 text-slate-400" />
                                </div>
                                {/* Pulsing Rings */}
                                <motion.div
                                    className="absolute inset-0 rounded-2xl border border-slate-300"
                                    animate={{ scale: [1, 1.2], opacity: [0.5, 0] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            </div>
                            <div className="text-center">
                                <div className="text-sm font-bold text-slate-700">RAW DATA</div>
                                <div className="text-[10px] text-slate-400 font-mono mt-1">SAP / SALESFORCE / ORACLE</div>
                            </div>
                        </motion.div>

                        {/* 2. The Akashic Brain */}
                        <motion.div
                            className="flex flex-col items-center gap-6"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="relative">
                                <div className="p-8 rounded-full bg-white border border-blue-100 shadow-[0_10px_40px_-10px_rgba(59,130,246,0.3)] z-10 relative">
                                    <BrainCircuit className="w-12 h-12 text-blue-600" />
                                </div>
                                <motion.div
                                    className="absolute inset-0 rounded-full border border-blue-200"
                                    animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                />
                                <div className="absolute top-0 right-0 p-1.5 bg-amber-400 rounded-full animate-pulse border-2 border-white shadow-sm">
                                    <Zap size={12} className="text-white" fill="currentColor" />
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-lg font-bold text-blue-600">AKASHIC BRAIN</div>
                                <div className="text-[10px] text-blue-600/60 font-mono mt-1">REAL-TIME SYNTHESIS</div>
                            </div>
                        </motion.div>

                        {/* 3. The Insight */}
                        <motion.div
                            className="flex flex-col items-center gap-6"
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 }}
                        >
                            <div className="relative">
                                <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-lg z-10 relative">
                                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                                </div>
                                <motion.div
                                    className="absolute inset-0 rounded-2xl bg-emerald-100 blur-xl opacity-50"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 0.5 }}
                                    transition={{ delay: 0.8, duration: 0.5 }}
                                />
                            </div>
                            <div className="text-center">
                                <div className="text-sm font-bold text-emerald-600">INSTANT INSIGHT</div>
                                <div className="text-[10px] text-slate-400 font-mono mt-1">DECISION READY</div>
                            </div>
                        </motion.div>

                    </div>
                </div>

            </div>
        </section>
    );
}
