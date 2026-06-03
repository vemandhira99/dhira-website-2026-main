"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Flag, Rocket, Globe, Award, Target, Zap, TrendingUp, Sparkles } from "lucide-react";

const MILESTONES = [
    {
        year: "2018",
        title: "The Beginning",
        desc: "DHIRA sparked into life! A passionate team united with a clear mission: to cut through data complexity and make real-time intelligence accessible. We saw businesses drowning in data but starving for insights—and set out to change that.",
        icon: Rocket, // Launch
        color: "text-blue-500",
        bg: "bg-blue-100",
        border: "border-blue-500"
    },
    {
        year: "2019",
        title: "Early Impact",
        desc: "Our first major enterprise project was a success. This crucial win validated our partnership-driven approach and proved that our focus on tangible, real-world results was hitting the mark.",
        icon: Target, // Impact
        color: "text-indigo-500",
        bg: "bg-indigo-100",
        border: "border-indigo-500"
    },
    {
        year: "2020",
        title: "Building the Future",
        desc: "We began dreaming bigger and started developing the Akashic Platform—our vision for an end-to-end data and AI solution designed to be both powerful and genuinely intuitive for businesses to use.",
        icon: Zap, // Building/Energy
        color: "text-amber-500",
        bg: "bg-amber-100",
        border: "border-amber-500"
    },
    {
        year: "2021",
        title: "Delivering at Scale",
        desc: "A pivotal year. We were entrusted with a critical nationwide public-impact project. This milestone demonstrated DHIRA’s ability to deliver robust, high-impact solutions while handling immense scale and complexity—impacting millions.",
        icon: Globe, // Scale/Global
        color: "text-emerald-500",
        bg: "bg-emerald-100",
        border: "border-emerald-500"
    },
    {
        year: "2023",
        title: "Akashic Takes Flight",
        desc: "Lift-off! The Akashic Platform officially launched, offering businesses a unified no-code/low-code environment for intelligent transformation. At the same time, the DHIRA team grew to over 50, accelerating product engineering successes and strengthening our ability to deliver bespoke digital and AI solutions.",
        icon: Flag, // Launch/Milestone
        color: "text-purple-500",
        bg: "bg-purple-100",
        border: "border-purple-500"
    },
    {
        year: "2024",
        title: "Widespread Adoption",
        desc: "The best part yet—businesses across diverse sectors began successfully adopting the Akashic Platform to streamline operations, make smarter decisions, and innovate faster with real-time insights.",
        icon: TrendingUp, // Adoption/Growth
        color: "text-pink-500",
        bg: "bg-pink-100",
        border: "border-pink-500"
    },
    {
        year: "2025",
        title: "Always Evolving",
        desc: "Our journey of growth and innovation continues. With expanding successes across both the Akashic Platform and Product Engineering, we remain more committed than ever to helping organizations thrive as real-time enterprises. Stay tuned.",
        icon: Sparkles, // Evolving/Magic
        color: "text-cyan-500",
        bg: "bg-cyan-100",
        border: "border-cyan-500"
    },
    {
        year: "2026",
        title: "The Next Era",
        desc: "Expanding horizons and creating new milestones in AI governance, establishing DHIRA as a global leader in responsible, intelligent transformation.",
        icon: Award, // Future/Award
        color: "text-orange-500",
        bg: "bg-orange-100",
        border: "border-orange-500"
    }
];

export function JourneyTimeline() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* 1. Header & Founder Intro */}
                <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
                    <div className="relative order-2 md:order-1">
                        {/* Founder Image */}
                        <div className="relative w-80 h-96 mx-auto md:mx-0 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                            <Image
                                src="/assets/dilip-hanumara.png"
                                alt="Dilip Hanumara"
                                fill
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                        {/* Decorative blob behind */}
                        <div className="absolute top-10 -left-10 w-64 h-64 bg-slate-100 rounded-full blur-3xl -z-10"></div>

                        {/* Quote Card */}
                        <div className="absolute -bottom-8 right-0 md:-right-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-50 max-w-xs">
                            <p className="text-slate-600 italic font-serif text-sm leading-relaxed mb-4">
                                "We saw organisations drowning in data but starving for insights — so we built DHIRA to make trustworthy intelligence available at scale."
                            </p>
                            <div className="font-bold text-slate-900 text-sm">Dilip Hanumara</div>
                            <div className="text-xs text-blue-500 font-medium">Founder & CEO</div>
                        </div>
                    </div>

                    <div className="order-1 md:order-2 text-center md:text-left">
                        <span className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-4 block">Our Story</span>
                        <h2 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-8 leading-tight">
                            Journey of <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Transformation</span>
                        </h2>
                        <p className="text-xl text-slate-600 leading-relaxed max-w-lg mx-auto md:mx-0">
                            From a spark of an idea to a global platform empowering millions. This is how we built DHIRA.
                        </p>
                    </div>
                </div>


                {/* 2. Scroll-Sync Timeline */}
                <div className="relative">
                    {/* The Path Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-100 via-indigo-100 to-slate-100 -translate-x-1/2 hidden md:block rounded-full"></div>

                    <div className="space-y-24 md:space-y-32 relative pb-24">
                        {MILESTONES.map((item, index) => (
                            <TimelineItem key={item.year} item={item} index={index} />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}

function TimelineItem({ item, index }: { item: any, index: number }) {
    const isEven = index % 2 === 0;
    const Icon = item.icon;
    const ref = useRef(null);
    const isInView = useInView(ref, { margin: "-45% 0px -45% 0px" }); // Active when in center 10%

    return (
        <motion.div
            ref={ref}
            className={`flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12 ${isEven ? "" : "md:flex-row-reverse"} transition-all duration-700 ${isInView ? "opacity-100 scale-100" : "opacity-40 scale-95 blur-[1px]"}`}
        >
            {/* Content Side */}
            <div className={`flex-1 text-center ${isEven ? "md:text-right" : "md:text-left"}`}>
                <div className={`inline-flex items-center gap-2 mb-3 ${isEven ? "md:flex-row-reverse" : "md:flex-row"}`}>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-500 ${isInView ? `${item.bg} ${item.color} shadow-lg` : "bg-slate-100 text-slate-400"}`}>
                        {item.year}
                    </span>
                </div>
                <h3 className={`text-2xl font-bold mb-3 transition-colors duration-500 ${isInView ? "text-slate-900" : "text-slate-400"}`}>{item.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base max-w-sm mx-auto md:mx-0 ml-auto mr-auto md:mr-0 md:ml-0">
                    {item.desc}
                </p>
            </div>

            {/* Center Node */}
            <div className="relative shrink-0 z-10">
                <div className={`w-14 h-14 rounded-full border-4 flex items-center justify-center transition-all duration-700 shadow-xl ${isInView ? `bg-white ${item.border} ${item.color} scale-110` : "bg-slate-50 border-slate-200 text-slate-300 scale-90"}`}>
                    <Icon size={24} />
                </div>

                {/* Connector pulse when active */}
                {isInView && (
                    <div className="absolute inset-0 rounded-full bg-current opacity-20 animate-ping"></div>
                )}

                {/* Connector Line to main path */}
                <div className={`absolute top-1/2 -mt-0.5 w-8 h-0.5 ${isEven ? "right-14" : "left-14"} ${isInView ? "bg-gradient-to-r from-blue-500 to-transparent" : "bg-slate-200"} hidden md:block transition-all duration-700`}></div>
            </div>

            {/* Empty Space for Balance */}
            <div className="flex-1 hidden md:block"></div>
        </motion.div>
    );
}
