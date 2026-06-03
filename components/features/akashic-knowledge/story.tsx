"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { AlertCircle, BookOpen, TrendingUp, Clock as ClockIcon } from 'lucide-react';

const TIMELINE_EVENTS = [
    {
        time: "08:00 AM",
        title: "'At-Risk' Alert Received",
        desc: "AI identifies student struggling with Quadratic Equations based on yesterday's quiz.",
        icon: <AlertCircle className="w-6 h-6 text-red-500" />,
        color: "border-red-500/50 bg-red-500/10",
    },
    {
        time: "08:15 AM",
        title: "Remedial Content Assigned",
        desc: "System auto-generates a personalized 5-minute explanation video in Hindi.",
        icon: <BookOpen className="w-6 h-6 text-amber-500" />,
        color: "border-amber-500/50 bg-amber-500/10",
    },
    {
        time: "09:00 AM",
        title: "Engagement +20%",
        desc: "Student completes the module. Confidence score updates in real-time.",
        icon: <TrendingUp className="w-6 h-6 text-green-500" />,
        color: "border-green-500/50 bg-green-500/10",
    },
];

export function Story() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"],
    });

    return (
        <section ref={containerRef} className="py-24 bg-slate-950 text-white relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">A Teacher's Morning.</h2>
                    <p className="text-slate-400">How the grid empowers educators, minute by minute.</p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Central Line */}
                    <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-slate-800 via-amber-500/50 to-slate-800 md:-translate-x-1/2" />

                    <div className="space-y-24">
                        {TIMELINE_EVENTS.map((event, index) => {
                            const isEven = index % 2 === 0;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.6 }}
                                    className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row pl-12 md:pl-0 gap-8`}
                                >
                                    {/* Time Marker on Line */}
                                    <div className="absolute left-[11px] md:left-1/2 w-5 h-5 rounded-full bg-slate-950 border-4 border-amber-500 z-10 md:-translate-x-1/2" />

                                    {/* Content Card */}
                                    <div className={`w-full md:w-[45%] p-6 rounded-xl border backdrop-blur-sm ${event.color} hover:bg-slate-900 transition-colors`}>
                                        <div className="flex items-center gap-3 mb-3 border-b border-white/5 pb-3">
                                            <div className="p-2 rounded bg-slate-950/50 text-slate-200">
                                                {event.icon}
                                            </div>
                                            <div className="text-sm font-mono text-slate-300 flex items-center gap-2">
                                                <ClockIcon className="w-3 h-3" />
                                                {event.time}
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                                        <p className="text-slate-400 text-sm leading-relaxed">{event.desc}</p>
                                    </div>

                                    {/* Placeholder for opposite side (balance) */}
                                    <div className="hidden md:block w-[45%]" />
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
