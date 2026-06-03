"use client";

import { motion } from "framer-motion";
import { AlertTriangle, EyeOff, MicOff } from "lucide-react";

const cards = [
    {
        id: "panic",
        title: "The Panic",
        headline: "Monday Morning Fire Drills",
        desc: "Frantic alignment meetings replacing strategic execution.",
        icon: <AlertTriangle className="w-8 h-8" />,
        color: "text-red-500",
        bg: "bg-red-50",
        border: "border-red-100"
    },
    {
        id: "leak",
        title: "The Leak",
        headline: "4-Day Blind Spots",
        desc: "Costing 2% margin leakage every quarter due to delayed reaction.",
        icon: <EyeOff className="w-8 h-8" />,
        color: "text-amber-500",
        bg: "bg-amber-50",
        border: "border-amber-100"
    },
    {
        id: "silence",
        title: "The Silence",
        headline: "Boardroom Delays",
        desc: "Critical decisions stalled by static, conflicting spreadsheets.",
        icon: <MicOff className="w-8 h-8" />,
        color: "text-slate-500",
        bg: "bg-slate-50",
        border: "border-slate-200"
    },
];

export function Crisis() {
    return (
        <section className="py-32 bg-[#FDFDFD] text-slate-900 overflow-hidden relative border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Section Header */}
                <div className="mb-20 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-slate-900">
                        The High Cost of <span className="text-slate-400">Hindsight</span>.
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">
                        Waiting for the month-end report is no longer a valid strategy.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {cards.map((card, index) => (
                        <motion.div
                            key={card.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{
                                y: -5,
                                boxShadow: "0 20px 40px -10px rgba(0,0,0,0.1)"
                            }}
                            className="group relative p-8 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300"
                        >
                            {/* Highlight line on top */}
                            <div className={`absolute top-0 left-8 right-8 h-1 rounded-b-full ${card.bg.replace('bg-', 'bg-').replace('50', '500')} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                            {/* Icon */}
                            <div className={`mb-6 p-4 rounded-xl w-fit transition-colors duration-300 ${card.bg} ${card.color}`}>
                                {card.icon}
                            </div>

                            {/* Content */}
                            <div className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-3">
                                {card.title}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                {card.headline}
                            </h3>
                            <p className="text-base text-slate-500 leading-relaxed">
                                {card.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
