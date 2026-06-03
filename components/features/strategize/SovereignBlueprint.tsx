"use client";

import { motion } from "framer-motion";
import { CONTENT } from "@/lib/content";

export function SovereignBlueprint() {
    // Cast to any to access new keys if types aren't auto-inferred yet
    const content = CONTENT.strategize.sovereignBlueprint as any;
    const { step, title, subtitle, strategicImperative, engineeringLogic, businessOutcome } = content;

    return (
        <section
            id="fold-3"
            className="relative min-h-screen bg-[#FDFDFD] py-32 flex items-center justify-center overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Visual: Digital Fortress (Light Mode) - RIGHT SIDE */}
                <div className="relative h-[500px] w-full bg-white rounded-full flex items-center justify-center overflow-hidden order-2">
                    {/* Background Grid for Blueprint feel */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:20px_20px] rounded-full" />

                    {/* Rotating Rings */}
                    {[60, 50, 40].map((size, i) => (
                        <motion.div
                            key={i}
                            className={`absolute rounded-full border border-[#D4AF37]/${40 - (i * 5)}`}
                            style={{ width: `${size}%`, height: `${size}%` }}
                            animate={{ rotate: 360 }}
                            transition={{ duration: 30 + (i * 10), ease: "linear", repeat: Infinity, repeatType: "loop", direction: i % 2 === 0 ? "normal" : "reverse" }}
                        >
                            <div className="absolute top-0 left-1/2 w-3 h-3 bg-white border border-[#D4AF37] rounded-full -translate-x-1/2 -translate-y-1/2 shadow-sm" />
                        </motion.div>
                    ))}

                    {/* Central Core */}
                    <div className="relative z-10 w-32 h-32 bg-white/80 backdrop-blur-md rounded-full border border-[#D4AF37]/30 flex items-center justify-center shadow-2xl shadow-[#D4AF37]/20">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37]/20 to-transparent rounded-full flex items-center justify-center">
                            <div className="w-4 h-4 bg-[#D4AF37] rounded-sm rotate-45" />
                        </div>
                    </div>
                </div>

                {/* Text Content - LEFT SIDE */}
                <div className="order-1">
                    <div className="flex items-center gap-4 mb-8">
                        <span className="text-[#D4AF37] font-bold text-xs tracking-widest uppercase bg-[#D4AF37]/10 px-3 py-1.5 rounded-full ring-1 ring-[#D4AF37]/20">
                            {step}
                        </span>
                        <div className="h-[1px] bg-slate-200 flex-1" />
                    </div>

                    <h2 className="text-4xl md:text-5xl font-medium text-slate-900 mb-6 leading-[1.1] tracking-tight">
                        {title}
                    </h2>

                    <p className="text-lg md:text-xl text-slate-600 mb-12 font-normal leading-relaxed">
                        {subtitle}
                    </p>

                    <div className="grid grid-cols-1 gap-10 mb-12">
                        <div>
                            <h3 className="text-xs font-bold text-slate-900 mb-3 uppercase tracking-widest flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-slate-900 rounded-full" />
                                The Strategic Imperative
                            </h3>
                            <p className="text-slate-600 text-sm leading-7 pl-4 border-l-2 border-slate-100">
                                {strategicImperative}
                            </p>
                        </div>
                        <div>
                            <h3 className="text-xs font-bold text-slate-900 mb-3 uppercase tracking-widest flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full" />
                                The Engineering Logic
                            </h3>
                            <p className="text-slate-600 text-sm leading-7 pl-4 border-l-2 border-slate-100">
                                {engineeringLogic}
                            </p>
                        </div>
                    </div>

                    {/* Business Outcome Card */}
                    <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-xl shadow-slate-200/40 relative overflow-hidden group hover:border-[#00E5FF]/30 transition-colors">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#00E5FF]" />
                        <h3 className="text-[#00E5FF] font-bold tracking-widest text-[10px] uppercase mb-4">
                            Business Outcome
                        </h3>
                        <p className="text-slate-800 text-lg font-medium leading-snug relative z-10">
                            {businessOutcome}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
