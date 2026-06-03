"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Footer() {
    return (
        <section className="py-32 bg-slate-900 text-white text-center relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-red-900/20 to-transparent pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-7xl font-bold tracking-tighter mb-8"
                >
                    Ready to Deploy <br />
                    <span className="text-red-500">Life-Saving AI?</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <button className="group relative bg-white text-slate-900 px-10 py-5 rounded-full text-xl font-bold hover:bg-slate-100 transition-all flex items-center gap-3 mx-auto">
                        Partner with Us
                        <ArrowRight className="group-hover:translate-x-1 transition-transform text-red-600" />
                    </button>
                    <p className="mt-6 text-slate-500">
                        Join the network saving lives at the edge.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
