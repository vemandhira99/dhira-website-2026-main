"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CONTENT } from "@/lib/content";

export function DeliveryImpact() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { impact } = CONTENT.deliveryUnified;

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Transform scroll progress to horizontal movement for the filmstrip
    // Assuming 4 cards, we'll shift the content to the left
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

    return (
        <section ref={containerRef} className="relative h-[300vh] bg-white">
            {/* STICKY CONTAINER */}
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">

                {/* BACKGROUND DATA STREAM (Cinematic Blur) */}
                <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                    <motion.div
                        initial={{ x: "-10%" }}
                        animate={{ x: "10%" }}
                        transition={{ duration: 20, repeat: Infinity, repeatType: "mirror", ease: "linear" }}
                        className="w-[120%] h-full bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.05)_0%,_transparent_70%)] blur-[100px]"
                    />
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-600/10 to-transparent" />
                </div>

                <div className="relative z-10">
                    {/* Header */}
                    <div className="max-w-7xl mx-auto px-6 mb-16">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-blue-600 font-mono text-[10px] tracking-[0.4em] uppercase mb-8 block font-bold"
                        >
                            // Intelligence_In_Motion
                        </motion.span>
                        <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tighter">
                            {impact.header}
                        </h2>
                        <p className="text-lg md:text-xl text-slate-500 font-light max-w-2xl">
                            {impact.subheader}
                        </p>
                    </div>

                    {/* FILMSTRIP (Horizontal Content) */}
                    <motion.div
                        style={{ x }}
                        className="flex gap-8 px-[5vw]"
                    >
                        {impact.cards.map((card, i) => (
                            <motion.div
                                key={i}
                                className="flex-shrink-0 w-[400px] md:w-[600px] p-10 md:p-14 bg-white border border-slate-100 rounded-[48px] shadow-[0_40px_100px_rgba(0,0,0,0.04)] group hover:border-blue-200 transition-all duration-700"
                            >
                                <div className="mb-10 flex items-center justify-between">
                                    <span className="text-[10px] font-bold tracking-[0.2em] text-blue-600 uppercase font-mono bg-blue-50 px-4 py-2 rounded-full">
                                        {card.category}
                                    </span>
                                    <div className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                        +
                                    </div>
                                </div>

                                <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 tracking-tight">
                                    {card.title}
                                </h3>

                                <p className="text-slate-500 text-lg md:text-xl leading-relaxed font-light">
                                    {card.desc}
                                </p>

                                <div className="mt-12 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all">
                                    <div className="w-12 h-[1px] bg-blue-600" />
                                    <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">Mission Accomplished</span>
                                </div>
                            </motion.div>
                        ))}

                        {/* Empty spacer for end of scroll */}
                        <div className="flex-shrink-0 w-[20vw]" />
                    </motion.div>
                </div>

                {/* SCROLL PROGRESS INDICATOR (Horizontal) */}
                <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-64 h-[2px] bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                        style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
                        className="w-full h-full bg-blue-600"
                    />
                </div>
            </div>
        </section>
    );
}
