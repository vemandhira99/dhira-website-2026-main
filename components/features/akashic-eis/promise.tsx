"use client";

import { motion } from "framer-motion";
import { Layers, ArrowDown } from "lucide-react";

export function PromiseSection() {
    return (
        <section className="py-32 bg-[#F9FAFB] text-slate-900 relative overflow-hidden border-t border-slate-200">

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

                {/* Text Content */}
                <div className="space-y-8 z-10">
                    <div className="flex items-center gap-3 text-emerald-600 font-mono text-xs tracking-widest uppercase bg-emerald-50 w-fit px-3 py-1 rounded-full border border-emerald-100">
                        <Layers size={16} />
                        <span>Zero Disruption</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold leading-tight text-slate-900">
                        We don't "rip and replace". <br />
                        <span className="text-blue-600">We overlay.</span>
                    </h2>
                    <p className="text-slate-500 text-lg leading-relaxed">
                        Your ERP is the system of record. Akashic is the system of intelligence.
                        We connect to your existing data lake in read-only mode. No migration nightmares. No downtime.
                    </p>

                    <div className="flex gap-4 pt-4">
                        <div className="flex items-center gap-2 text-sm text-slate-600 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                            Read-Only Access
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                            SOC-2 Compliant
                        </div>
                    </div>
                </div>

                {/* Visual: Isometric Overlay - Light Mode */}
                <div className="relative h-[500px] w-full flex items-center justify-center perspective-[1000px]">
                    <div className="relative w-80 h-80 transform-style-3d rotate-x-[60deg] rotate-z-[45deg]">

                        {/* Bottom Layer: Legacy Systems */}
                        <motion.div
                            initial={{ z: 0, opacity: 0 }}
                            whileInView={{ z: 0, opacity: 1 }}
                            transition={{ duration: 1 }}
                            className="absolute inset-0 bg-slate-100 border border-slate-300 shadow-xl flex items-center justify-center translate-z-0 group rounded-xl"
                        >
                            <div className="grid grid-cols-2 gap-4 w-full p-8 opacity-40 group-hover:opacity-60 transition-all duration-500 grayscale">
                                <div className="h-12 bg-slate-300 rounded flex items-center justify-center font-bold text-slate-500 text-xs text-center p-2">Oracle</div>
                                <div className="h-12 bg-slate-300 rounded flex items-center justify-center font-bold text-slate-500 text-xs text-center p-2">SAP</div>
                                <div className="h-12 bg-slate-300 rounded flex items-center justify-center font-bold text-slate-500 text-xs text-center p-2">Salesforce</div>
                                <div className="h-12 bg-slate-300 rounded flex items-center justify-center font-bold text-slate-500 text-xs text-center p-2">Snowflake</div>
                            </div>
                        </motion.div>

                        {/* Connection Lines */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="absolute inset-0 flex items-center justify-center transform translate-z-[50px]"
                        >
                            <div className="w-full h-full border border-blue-300 border-dashed rounded-xl" />
                            <ArrowDown className="text-blue-500 animate-bounce absolute" />
                        </motion.div>

                        {/* Top Layer: Akashic Overlay */}
                        <motion.div
                            initial={{ z: 200, opacity: 0 }}
                            whileInView={{ z: 100, opacity: 1 }}
                            transition={{ duration: 1.2, type: "spring" }}
                            className="absolute inset-0 bg-blue-50/60 backdrop-blur-md border border-blue-200 shadow-[0_20px_60px_-10px_rgba(59,130,246,0.3)] flex items-center justify-center transform translate-z-[100px] rounded-xl"
                        >
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-600">AKASHIC</div>
                                <div className="text-[10px] text-blue-400 tracking-widest uppercase font-semibold">Intelligence Layer</div>
                            </div>

                            {/* Floating Nodes */}
                            <div className="absolute -top-4 -right-4 w-3 h-3 bg-blue-500 rounded-full animate-ping" />
                            <div className="absolute -bottom-4 -left-4 w-3 h-3 bg-blue-500 rounded-full animate-ping delay-75" />
                        </motion.div>

                    </div>
                </div>

            </div>
        </section>
    );
}
