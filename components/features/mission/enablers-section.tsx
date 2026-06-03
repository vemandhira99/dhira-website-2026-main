"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Award, Sparkles } from "lucide-react";

export function EnablersSection() {
    return (
        <section className="py-32 bg-slate-50 relative overflow-hidden perspective-[2000px]">
            {/* 3D Space Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-white to-transparent z-10"></div>

            {/* Floating Elements for Depth */}
            <div className="absolute top-1/4 left-10 w-64 h-64 bg-blue-100/30 rounded-full blur-3xl -z-10 animate-blob"></div>
            <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-indigo-100/30 rounded-full blur-3xl -z-10 animate-blob animation-delay-2000"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-20">
                <div className="text-center mb-20 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tighter mb-4 drop-shadow-sm">The Enablers</h2>
                        <p className="text-blue-600 font-serif italic text-xl">Architects of Intelligence</p>
                    </motion.div>
                </div>

                <div className="flex flex-col items-center gap-20">

                    {/* Level 1: The Visionary (3D Tilt) */}
                    <TiltCard className="relative group w-full max-w-3xl cursor-default">
                        {/* Connecting Beam (Down) */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-[2px] h-20 bg-gradient-to-b from-blue-500 to-transparent overflow-hidden opacity-30">
                            <div className="absolute top-0 left-0 w-full h-1/2 bg-blue-400 blur-[2px] animate-drop"></div>
                        </div>

                        <div className="relative bg-white rounded-[2.5rem] p-10 md:p-14 flex flex-col md:flex-row items-center gap-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white/40 ring-1 ring-slate-900/5 transition-shadow duration-500 hover:shadow-[0_30px_70px_-12px_rgba(59,130,246,0.15)]">
                            <div className="absolute top-6 right-6 p-4 opacity-5 pointer-events-none">
                                <Sparkles size={140} className="text-blue-600" />
                            </div>

                            <div className="shrink-0 relative w-56 h-56 rounded-full border-[6px] border-slate-50 shadow-2xl shadow-blue-900/10 overflow-hidden group-hover:scale-105 transition-transform duration-700 ease-out">
                                <Image
                                    src="/assets/dilip-hanumara.png"
                                    alt="Dilip Hanumara"
                                    fill
                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-110"
                                />
                            </div>

                            <div className="text-center md:text-left relative z-10">
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600 text-white text-[11px] font-bold tracking-widest uppercase mb-6 shadow-lg shadow-blue-500/20 transform group-hover:-translate-y-1 transition-transform duration-300">
                                    <Award size={12} /> The Visionary
                                </div>
                                <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5 tracking-tight">Dilip Hanumara</h3>
                                <p className="text-slate-600 text-lg md:text-xl leading-relaxed font-light mb-3 max-w-lg">
                                    "Dominance over data. That’s the mission. We built DHIRA to enable trusted intelligence at population scale."
                                </p>
                                <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Founder & CEO</div>
                            </div>
                        </div>
                    </TiltCard>

                    {/* Connection Nodes (Visual) */}
                    <div className="relative w-full max-w-5xl h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent hidden md:block opacity-60">
                        <div className="absolute left-1/4 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-100 border border-blue-400"></div>
                        <div className="absolute left-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-blue-500 border-4 border-blue-100 shadow-xl"></div>
                        <div className="absolute right-1/4 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-100 border border-blue-400"></div>

                        {/* Vertical Connectors to Team */}
                        <div className="absolute top-0 left-1/4 w-px h-12 bg-gradient-to-b from-blue-200 to-transparent"></div>
                        <div className="absolute top-0 right-1/4 w-px h-12 bg-gradient-to-b from-blue-200 to-transparent"></div>
                        <div className="absolute top-0 left-1/2 w-px h-12 bg-gradient-to-b from-blue-300 to-transparent"></div>
                    </div>

                    {/* Level 2: The Leadership (3D Grid) */}
                    <div className="grid md:grid-cols-3 gap-8 w-full max-w-6xl px-4 perspective-[1000px]">
                        {[
                            {
                                name: "Sirish Simha",
                                role: "Head of Technology",
                                tagline: "The Architect",
                                img: "/images/mission/sirish-new.png",
                                desc: "30-year veteran in data architecture & engineering (ex-Intel). Builds scalable, robust insight platforms."
                            },
                            {
                                name: "Rupa Sridhar",
                                role: "Head of Solutions",
                                tagline: "The Strategist",
                                img: "/images/mission/rupa-new.png",
                                desc: "25+ years primarily in digital transformation & aligning technology with business outcomes across verticals."
                            },
                            {
                                name: "Rajiv Kumar",
                                role: "Head of Talent & HR",
                                tagline: "The Catalyst",
                                img: "/images/mission/rajiv-new.png",
                                desc: "20 years in HR strategy. Building an AI-ready workforce and high-impact culture."
                            },
                        ].map((person, idx) => (
                            <TiltCard key={person.name} className="h-full">
                                <div className="relative h-full bg-white rounded-[2rem] p-8 md:p-10 text-center shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-slate-100 ring-1 ring-slate-900/5 transition-all duration-500 hover:shadow-[0_20px_50px_-10px_rgba(59,130,246,0.1)] group">

                                    <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-[4px] border-slate-50 shadow-lg mb-8 relative group-hover:border-blue-50 transition-colors duration-500">
                                        <Image
                                            src={person.img}
                                            alt={person.name}
                                            fill
                                            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-110"
                                        />
                                    </div>

                                    <div className="inline-block px-3 py-1 rounded-full bg-slate-50 text-blue-600 text-[10px] font-bold tracking-widest uppercase mb-4 border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors">{person.tagline}</div>

                                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{person.name}</h3>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-5">{person.role}</div>

                                    <p className="text-slate-600 text-[15px] leading-relaxed font-light">
                                        {person.desc}
                                    </p>
                                </div>
                            </TiltCard>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ----------------------------------------------------------------------
// 3D Tilt Card Component
// ----------------------------------------------------------------------
function TiltCard({ children, className }: { children: React.ReactNode, className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXFromCenter = e.clientX - (rect.left + width / 2);
        const mouseYFromCenter = e.clientY - (rect.top + height / 2);

        // Rotate X based on Y distance (up/down tilt)
        // Rotate Y based on X distance (left/right tilt)
        const rotateXVal = (mouseYFromCenter / height) * -20; // Max -10 to 10 deg
        const rotateYVal = (mouseXFromCenter / width) * 20;   // Max -10 to 10 deg

        x.set(rotateXVal);
        y.set(rotateYVal);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            ref={ref}
            className={className}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX: mouseX,
                rotateY: mouseY,
                transformStyle: "preserve-3d",
            }}
        >
            {children}
        </motion.div>
    );
}
