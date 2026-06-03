"use client";

import { motion } from "framer-motion";
import { ArrowRight, Landmark, GraduationCap, Building2 } from "lucide-react";
import Image from "next/image";

const IMPACT_CASES = [
    {
        title: "National-Scale E-Governance",
        subtitle: "Unified Public Service Architecture",
        description: "Akashic enables large-scale public platforms to unify vast citizen data, streamline critical services, and provide real-time analytical insights for transparent, secure, and efficient national administration.",
        icon: Landmark,
        color: "blue",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800", // Tall building / Pillar style
    },
    {
        title: "Transforming Education with Data Intelligence",
        subtitle: "Population-Scale Learning Insights",
        description: "For major educational initiatives serving millions, Akashic processes and analyzes learning data—empowering educators with crucial insights to enhance content and improve student outcomes.",
        icon: GraduationCap,
        color: "indigo",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800", // Network / Knowledge graph style
    },
    {
        title: "Driving Enterprise Agility & Insight",
        subtitle: "Strategic Data Orchestration",
        description: "Across diverse industries, businesses leverage Akashic to break down silos and gaining a unified, real-time view of their operations—leading to smarter, faster decisions and competitive advantage.",
        icon: Building2,
        color: "sky",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800", // Digital earth / data flow style
    }
];

export default function AkashicImpact() {
    return (
        <section className="relative py-32 bg-white overflow-hidden">
            <div className="container mx-auto px-6 mb-20">
                <div className="max-w-3xl">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-xs font-mono tracking-widest text-[#999] uppercase mb-4 block"
                    >
                        Impact & Scale
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-tight"
                    >
                        From Platform Potential<br />
                        to <span className="text-blue-600">Proven Impact.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-slate-500 mt-8 max-w-2xl font-light leading-relaxed"
                    >
                        The true power of Akashic is realized when unified capabilities solve significant business
                        and societal challenges, delivering intelligent transformation at scale.
                    </motion.p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row h-auto md:h-[700px] w-full border-t border-slate-100">
                {IMPACT_CASES.map((item, i) => {
                    const Icon = item.icon;
                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="group relative flex-1 min-h-[500px] md:min-h-full border-b md:border-b-0 md:border-r border-slate-100 overflow-hidden flex flex-col justify-end p-10 cursor-pointer"
                        >
                            {/* Background Image Layer */}
                            <div className="absolute inset-0 z-0">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.5s] ease-out opacity-20 group-hover:opacity-40"
                                />
                                {/* Bottom Fade */}
                                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent z-1" />
                            </div>

                            {/* Content */}
                            <div className="relative z-10 flex flex-col items-start h-full justify-between">
                                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-blue-600 group-hover:border-blue-100 shadow-sm transition-all duration-500">
                                    <Icon className="w-6 h-6" />
                                </div>

                                <div className="w-full">
                                    <span className="text-[10px] font-mono tracking-[0.2em] text-slate-400 uppercase mb-3 block">{item.subtitle}</span>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-6 group-hover:text-blue-600 transition-colors duration-500">{item.title}</h3>

                                    <div className="max-h-0 group-hover:max-h-40 overflow-hidden transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100">
                                        <p className="text-sm text-slate-500 leading-relaxed font-light mb-8">
                                            {item.description}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-widest group-hover:gap-4 transition-all duration-300 pt-6 border-t border-slate-100 w-full">
                                        <span>Read Case Study</span>
                                        <ArrowRight className="w-4 h-4 text-blue-600" />
                                    </div>
                                </div>
                            </div>

                            {/* Hover Reveal Glow */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-blue-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
