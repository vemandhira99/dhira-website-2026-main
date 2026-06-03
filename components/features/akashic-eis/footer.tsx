"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

export function Footer() {
    return (
        <footer className="py-32 bg-[#FDFDFD] text-slate-900 border-t border-slate-100 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-blue-100/50 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 text-slate-900"
                >
                    Ready to Upgrade Your <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Decision OS?</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto"
                >
                    Join the executives leading from the future. Schedule a 30-minute pilot demonstration with our engineering team.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, type: "spring" }}
                >
                    <button className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-full font-bold text-lg hover:bg-slate-800 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl">
                        <Calendar className="w-5 h-5" />
                        <span>Schedule a Pilot</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>

                <div className="mt-20 pt-10 border-t border-slate-100 text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>© 2026 Akashic Systems. All rights reserved.</div>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-slate-900 transition-colors">Security</a>
                        <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
