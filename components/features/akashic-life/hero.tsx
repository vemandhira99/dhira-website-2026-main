"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Activity, ArrowRight } from "lucide-react";

export function Hero() {
    const [count, setCount] = useState(12402);

    useEffect(() => {
        const interval = setInterval(() => {
            // Randomly increase the count every few seconds to simulate live data
            if (Math.random() > 0.7) {
                setCount(prev => prev + 1);
            }
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="h-screen w-full bg-white relative flex items-center justify-center overflow-hidden">
            {/* Background: Pulse Animation */}
            <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0.5, scale: 0.8 }}
                        animate={{ opacity: 0, scale: 2 }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: i * 1,
                            ease: "easeOut"
                        }}
                        className="absolute w-[600px] h-[600px] rounded-full border border-red-500/10 bg-red-50/5"
                    />
                ))}
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col items-center"
                >
                    {/* Badge */}
                    <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-200 bg-red-50 text-red-600 text-xs font-bold tracking-wider uppercase">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                        Akashic Life
                    </div>

                    {/* Headline */}
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-slate-900 mb-6">
                        AI Where It <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-500">
                            Matters Most.
                        </span>
                    </h1>

                    {/* Subhead */}
                    <p className="text-lg md:text-xl text-slate-500 max-w-2xl mb-10 leading-relaxed font-light">
                        Every day of delay puts a mother at risk. Akashic Life brings specialist-grade diagnostics to the remote edge—predicting high-risk pregnancies in seconds, even without the internet.
                    </p>

                    {/* CTA */}
                    <button className="group relative overflow-hidden rounded-full bg-red-600 px-8 py-4 text-white hover:bg-red-700 transition-all font-medium flex items-center gap-2">
                        <span>See the Impact</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>
            </div>

            {/* Floating Glass Card */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute bottom-10 right-6 md:right-10 bg-white/80 backdrop-blur-xl border border-red-100 p-6 rounded-2xl shadow-2xl max-w-xs z-20"
            >
                <div className="flex items-start justify-between mb-2">
                    <div className="p-2 bg-red-50 rounded-lg text-red-600">
                        <Activity size={20} />
                    </div>
                    <span className="flex h-2 w-2 translate-y-2">
                        <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                </div>
                <div className="text-3xl font-bold text-slate-900 tracking-tight font-mono">
                    {count.toLocaleString()}
                </div>
                <div className="text-sm text-slate-500 font-medium mt-1">
                    High-Risk Mothers identified this month.
                </div>
            </motion.div>
        </section>
    );
}
