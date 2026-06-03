"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Server, Database, Activity } from 'lucide-react';

const STATS = [
    {
        icon: <Activity className="w-8 h-8 text-blue-500" />,
        value: "5 Billion+",
        label: "Learning Sessions",
        desc: "Individual adaptive journeys powered by AI."
    },
    {
        icon: <Database className="w-8 h-8 text-purple-500" />,
        value: "20TB+",
        label: "Content Library",
        desc: "From 4K video to interactive simulations."
    },
    {
        icon: <Server className="w-8 h-8 text-green-500" />,
        value: "Zero",
        label: "Downtime",
        desc: "99.99% uptime across 25,000 schools."
    }
];

export function Scale() {
    return (
        <section className="py-24 bg-slate-950 text-white relative border-t border-slate-900">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Battle-Tested.</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            "Infrastructure for a Billion. We built the rails for the world's largest education system."
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {STATS.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 text-center hover:bg-slate-900 transition-all hover:border-slate-700 hover:shadow-[0_0_30px_rgba(30,41,59,0.5)] group"
                        >
                            <div className="inline-block p-4 rounded-full bg-slate-950 border border-slate-800 mb-6 group-hover:scale-110 transition-transform">
                                {stat.icon}
                            </div>
                            <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</h3>
                            <p className="text-xl text-slate-200 font-medium mb-2">{stat.label}</p>
                            <p className="text-sm text-slate-500">{stat.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
