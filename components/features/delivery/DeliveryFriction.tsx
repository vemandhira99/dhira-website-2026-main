"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CONTENT } from "@/lib/content";

export function DeliveryFriction() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const apertureScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);
    const apertureRotate = useTransform(scrollYProgress, [0, 1], [0, 120]);
    const beamOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]);

    const frictionContent = CONTENT.deliveryUnified.friction;
    const frictionItems = frictionContent.body.split("\n\n").slice(1, 4);

    return (
        <section
            ref={sectionRef}
            id="fold-2"
            className="relative min-h-screen bg-[#FDFDFD] py-32 flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(0,0,0,1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,1)_1px,transparent_1px)] bg-[size:100px_100px]" />

            {/* THE DATA STORM (Chaos) */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <svg className="w-full h-full text-slate-200">
                    {Array.from({ length: 50 }).map((_, i) => (
                        <motion.circle
                            key={i}
                            r={Math.random() * 1.5 + 0.5}
                            fill="currentColor"
                            initial={{
                                x: Math.random() * 100 + "%",
                                y: Math.random() > 0.5 ? "-5%" : "105%",
                                opacity: 0
                            }}
                            animate={{
                                y: ["-5%", "105%"],
                                opacity: [0, 0.4, 0],
                                x: [Math.random() * 100 + "%", "50%"]
                            }}
                            transition={{
                                duration: 8 + Math.random() * 10,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                        />
                    ))}
                </svg>
            </div>

            {/* THE APERTURE (Central Visual) */}
            <motion.div
                style={{ scale: apertureScale, rotate: apertureRotate }}
                className="relative z-10 w-72 h-72 md:w-[450px] md:h-[450px]"
            >
                {/* Concentric Rings */}
                <div className="absolute inset-0 border border-slate-100 rounded-full scale-110 opacity-50" />
                <div className="absolute inset-0 border border-slate-200 rounded-full scale-125 opacity-30" />

                {/* The Core Aperture */}
                <div className="absolute inset-0 bg-white/60 backdrop-blur-2xl border border-slate-100 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden flex items-center justify-center">
                    {/* Inner Rotating Mechanics */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-16 border border-slate-200 rounded-full border-dashed"
                    />
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-24 border border-blue-600/10 rounded-full"
                    />

                    {/* The "Eye" of DHIRA */}
                    <div className="absolute w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center shadow-2xl">
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
                    </div>
                </div>

                {/* Structured Golden Beams Emerging */}
                <motion.div
                    style={{ opacity: beamOpacity }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    {Array.from({ length: 12 }).map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-[1.5px] h-[700px] bg-gradient-to-t from-transparent via-[#D4AF37]/30 to-transparent"
                            style={{ transform: `rotate(${i * 30}deg)` }}
                        />
                    ))}
                </motion.div>
            </motion.div>

            {/* CONTENT LAYER */}
            <div className="relative z-20 max-w-6xl mx-auto px-6 text-center mt-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-blue-600 font-mono text-[10px] tracking-[0.5em] uppercase mb-10 block font-bold"
                    >
                        // Organizational_Entropy_Diagnosis
                    </motion.span>

                    <h2 className="text-5xl md:text-7xl font-bold text-slate-900 mb-12 tracking-tighter leading-none">
                        {frictionContent.header}
                    </h2>
                    <p className="text-xl md:text-2xl text-blue-600 font-normal mb-20 tracking-tight max-w-3xl mx-auto leading-relaxed">
                        {frictionContent.subheader}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
                        {frictionItems.map((text, i) => {
                            const [title, desc] = text.split(": ");
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    viewport={{ once: true }}
                                    className="group p-10 bg-white border border-slate-100 rounded-[32px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:border-blue-100 transition-all duration-700"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                                        <span className="text-xs font-mono font-bold">0{i + 1}</span>
                                    </div>
                                    <h3 className="text-lg font-bold tracking-tight text-slate-900 mb-4">
                                        {title}
                                    </h3>
                                    <p className="text-slate-500 text-[15px] leading-relaxed font-light">
                                        {desc}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 0.5 }}
                        className="mt-24 pt-12 border-t border-slate-100 flex flex-col items-center"
                    >
                        <p className="text-slate-400 text-xs tracking-[0.2em] font-bold uppercase mb-4 font-mono">Neutralizing Chaos At Source</p>
                        <div className="w-1 h-12 bg-gradient-to-b from-slate-200 to-transparent" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
