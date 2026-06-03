"use client";

import { motion } from "framer-motion";
import { CONTENT } from "@/lib/content";
import { Lightbulb, Target, Code, Users, Rocket, Globe, Briefcase } from "lucide-react";

const PHILOSOPHY_ICONS = [Lightbulb, Target, Code, Users];
const ENGAGEMENT_ICONS = [Rocket, Globe, Briefcase];

export function DeliveryFocus() {
    const { focus } = CONTENT.deliveryUnified;

    return (
        <section className="relative py-32 bg-[#FDFDFD] overflow-hidden">
            {/* Ambient Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-50/30 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                {/* Header Section */}
                <div className="text-center max-w-4xl mx-auto mb-24">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-blue-600 font-mono text-[10px] tracking-[0.4em] uppercase mb-8 block font-bold"
                    >
                        // Engineering_Excellence
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl font-bold text-slate-900 mb-10 tracking-tighter leading-tight"
                    >
                        {focus.header}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="text-lg md:text-xl text-slate-500 font-light leading-relaxed"
                    >
                        {focus.subheader}
                    </motion.p>
                </div>

                {/* Grids Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Philosophy Grid */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="bg-blue-50/40 border border-blue-100/50 rounded-[40px] p-10 md:p-14"
                    >
                        <h3 className="text-2xl font-bold text-slate-900 mb-12 flex items-center gap-4">
                            <div className="w-2 h-8 bg-blue-600 rounded-full" />
                            {focus.philosophy.title}
                        </h3>
                        <div className="space-y-10">
                            {focus.philosophy.items.map((item, i) => {
                                const Icon = PHILOSOPHY_ICONS[i];
                                return (
                                    <div key={i} className="flex gap-6 group">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white shadow-sm border border-blue-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                                            <Icon size={20} className="group-hover:scale-110 transition-transform" />
                                        </div>
                                        <div>
                                            <h4 className="text-base font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                                                {item.title}
                                            </h4>
                                            <p className="text-slate-500 text-sm leading-relaxed font-light">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Engagement Grid */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="bg-slate-50 border border-slate-200/50 rounded-[40px] p-10 md:p-14"
                    >
                        <h3 className="text-2xl font-bold text-slate-900 mb-12 flex items-center gap-4">
                            <div className="w-2 h-8 bg-[#D4AF37] rounded-full" />
                            {focus.engagement.title}
                        </h3>
                        <div className="space-y-10">
                            {focus.engagement.items.map((item, i) => {
                                const Icon = ENGAGEMENT_ICONS[i];
                                return (
                                    <div key={i} className="flex gap-6 group">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-200 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-white transition-all duration-500">
                                            <Icon size={20} className="group-hover:scale-110 transition-transform" />
                                        </div>
                                        <div>
                                            <h4 className="text-base font-bold text-slate-900 mb-2 group-hover:text-[#D4AF37] transition-colors">
                                                {item.title}
                                            </h4>
                                            <p className="text-slate-500 text-sm leading-relaxed font-light">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
