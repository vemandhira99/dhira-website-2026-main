"use client";

import { motion } from "framer-motion";

export function Scale() {
    return (
        <section className="py-32 bg-white">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        From Village Vitals to <br />
                        <span className="text-blue-600">National Policy.</span>
                    </h2>
                    <p className="text-xl text-slate-500 max-w-3xl mx-auto mb-20 leading-relaxed">
                        The data that saves a single life today helps shape policy for millions tomorrow. Anonymized, aggregated, and actionable.
                    </p>
                </motion.div>

                {/* Hierarchical Tree Visual - CSS Only representation */}
                <div className="relative flex flex-col items-center gap-12">

                    {/* Level 3: National */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        className="relative z-30"
                    >
                        <div className="bg-slate-900 text-white px-8 py-4 rounded-xl shadow-xl border border-slate-700">
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">National Screen</div>
                            <div className="text-2xl font-bold">Health Ministry Dashboard</div>
                        </div>
                    </motion.div>

                    {/* Connector Lines */}
                    <div className="w-px h-12 bg-slate-300"></div>

                    {/* Level 2: District */}
                    <div className="relative w-full max-w-2xl">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-slate-300"></div>
                        <div className="grid grid-cols-2 gap-8">
                            {[1, 2].map((i) => (
                                <motion.div
                                    key={i}
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="flex flex-col items-center"
                                >
                                    <div className="w-px h-8 bg-slate-300"></div>
                                    <div className="bg-white px-6 py-3 rounded-lg shadow-md border border-slate-200 mt-2 w-full max-w-xs">
                                        <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">District</div>
                                        <div className="font-bold text-slate-800">Hospital Node</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Level 1: Villages */}
                    <div className="relative w-full max-w-4xl mt-4">
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <motion.div
                                    key={i}
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                    className="flex flex-col items-center"
                                >
                                    <div className="flex gap-2 justify-center mb-2">
                                        {[...Array(3)].map((_, j) => (
                                            <div key={j} className="w-1 h-8 bg-slate-200/50"></div>
                                        ))}
                                    </div>
                                    <div className="flex gap-2">
                                        {[...Array(5)].map((_, j) => (
                                            <div key={j} className="w-2 h-2 rounded-full bg-red-400"></div>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <div className="text-center mt-6 text-sm text-slate-400 font-medium">Thousands of Villages</div>
                    </div>

                </div>
            </div>
        </section>
    );
}
