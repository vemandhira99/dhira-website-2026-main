"use client";

import { motion } from "framer-motion";

export function Crisis() {
    return (
        <section className="py-24 bg-slate-50 border-t border-slate-100">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold text-slate-900 mb-4"
                    >
                        The Distance Between <span className="text-red-600">Risk and Rescue.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-slate-500 max-w-2xl mx-auto"
                    >
                        In rural healthcare, the enemy isn't just pathology. It's time.
                    </motion.p>
                </div>

                {/* Timeline Graphic */}
                <div className="relative mt-20">
                    {/* Connecting Line */}
                    <div className="absolute top-1/2 left-0 w-full h-px bg-slate-200 -translate-y-1/2 hidden md:block" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 relative">
                        {/* Traditional */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative z-10"
                        >
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-100 text-slate-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                Traditional Care
                            </div>
                            <div className="text-center">
                                <div className="text-5xl font-bold text-slate-300 mb-2">4 Days</div>
                                <div className="text-sm text-slate-500 font-medium">To Identify High Risk</div>
                                <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                                    Symptoms appear → Travel to clinic → Manual checks → Sample transport → Lab processing → Return travel → Diagnosis.
                                </p>
                            </div>
                        </motion.div>

                        {/* Akashic */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="bg-white p-8 rounded-2xl shadow-lg border border-red-100 relative z-10"
                        >
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-50 text-red-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                Akashic Life
                            </div>
                            <div className="text-center">
                                <div className="text-5xl font-bold text-red-600 mb-2">2 Minutes</div>
                                <div className="text-sm text-slate-500 font-medium">To Identify High Risk</div>
                                <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                                    Vitals input → On-device AI analysis → Instant Risk Score → Immediate Alert to District Hospital.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
