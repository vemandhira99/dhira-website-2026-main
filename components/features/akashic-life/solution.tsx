"use client";

import { motion } from "framer-motion";
import { Wifi, WifiOff, Smartphone, Cpu } from "lucide-react";
import { useState, useEffect } from "react";

export function Solution() {
    const [isOffline, setIsOffline] = useState(false);
    const [riskScore, setRiskScore] = useState(0);

    // Toggle Wifi Animation
    useEffect(() => {
        const interval = setInterval(() => {
            setIsOffline(prev => !prev);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    // Simulating Risk Score Calculation
    useEffect(() => {
        if (isOffline) {
            setRiskScore(0);
            const scoreInterval = setInterval(() => {
                setRiskScore(prev => {
                    if (prev >= 0.962) return 0.962;
                    return prev + 0.05;
                });
            }, 100);
            return () => clearInterval(scoreInterval);
        }
    }, [isOffline]);

    return (
        <section className="py-32 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-16">

                {/* Text Content */}
                <div className="md:w-1/2">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl font-bold text-slate-900 leading-tight mb-6">
                            Clinical Intelligence. <br />
                            <span className="text-slate-400">Offline.</span>
                        </h2>
                        <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                            We shrank the specialist into an algorithm. Using XGBoost models optimized for edge devices, Akashic Life processes 45+ clinical parameters directly on the phone. No cloud required.
                        </p>

                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                    <Cpu size={24} />
                                </div>
                                <div>
                                    <div className="font-bold text-slate-900">Edge AI Processing</div>
                                    <div className="text-sm text-slate-500">Zero latency, immediate results.</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Visual Bridge: Smartphone */}
                <div className="md:w-1/2 flex justify-center relative">
                    {/* Background blob */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl -z-10" />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        className="relative w-[280px] h-[580px] bg-slate-900 rounded-[3rem] border-8 border-slate-900 shadow-2xl overflow-hidden"
                    >
                        {/* Phone Screen */}
                        <div className="w-full h-full bg-white relative flex flex-col">
                            {/* Status Bar */}
                            <div className="h-6 bg-slate-900 w-full flex items-center justify-end px-4 gap-2">
                                <div className="text-[10px] text-white font-medium">10:42</div>
                                {isOffline ? (
                                    <WifiOff size={12} className="text-red-500" />
                                ) : (
                                    <Wifi size={12} className="text-white" />
                                )}
                                <div className="w-4 h-2 bg-slate-700 rounded-sm overflow-hidden">
                                    <div className="h-full bg-green-500 w-[80%]" />
                                </div>
                            </div>

                            {/* App Header */}
                            <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
                                <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-[10px] font-bold">A</div>
                                <div className="text-xs font-bold text-slate-900">Akashic Life</div>
                            </div>

                            {/* App Content */}
                            <div className="p-6 flex-1 flex flex-col justify-center items-center text-center">
                                {/* Connectivity Status Animation */}
                                <motion.div
                                    animate={{
                                        color: isOffline ? "#ef4444" : "#22c55e",
                                        scale: isOffline ? [1, 1.1, 1] : 1
                                    }}
                                    className="mb-8 p-3 rounded-full bg-slate-50"
                                >
                                    {isOffline ? <WifiOff size={32} /> : <Wifi size={32} />}
                                </motion.div>

                                <div className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-wide">
                                    {isOffline ? "Connection Lost. Switching to Local." : "Connected to Cloud"}
                                </div>

                                <h3 className="text-2xl font-bold text-slate-900 mb-1">
                                    Calculating Risk...
                                </h3>

                                <div className="text-5xl font-mono font-bold text-slate-900 my-4 tracking-tighter">
                                    {isOffline ? riskScore.toFixed(3) : "1.000"}
                                </div>

                                {isOffline && riskScore >= 0.9 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="inline-block px-4 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full"
                                    >
                                        HIGH RISK DETECTED
                                    </motion.div>
                                )}
                            </div>

                            {/* Bottom Action */}
                            <div className="p-4 border-t border-slate-100">
                                <div className="w-full h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white text-sm font-medium">
                                    Processing...
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
