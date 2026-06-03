"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, AlertTriangle, BrainCircuit, Play } from "lucide-react";

export function MondayMorning() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Smooth physics for the scroll progress
    const scrollProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    const steps = [
        {
            time: "09:00 AM",
            title: "System Nominal",
            desc: "Global Operations Dashboard shows all systems green. Typical start to the week.",
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            border: "border-emerald-100",
            icon: <CheckCircle2 size={24} />
        },
        {
            time: "09:05 AM",
            title: "Anomaly Detected",
            desc: "Supply Chain Latency Spike detected in APAC logistics node. +15% deviation.",
            color: "text-red-600",
            bg: "bg-red-50",
            border: "border-red-100",
            icon: <AlertTriangle size={24} />
        },
        {
            time: "09:10 AM",
            title: "AI Analysis",
            desc: "Akashic Engine correlates weather pattern with shipping route. Suggests alternate provider.",
            color: "text-blue-600",
            bg: "bg-blue-50",
            border: "border-blue-100",
            icon: <BrainCircuit size={24} />
        },
        {
            time: "09:15 AM",
            title: "Resolution",
            desc: "Re-routing executed automatically (approval threshold met). Margin impact neutralized.",
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            border: "border-emerald-100",
            icon: <Play size={24} />
        }
    ];

    return (
        <section ref={containerRef} className="bg-[#FDFDFD] text-slate-900 relative border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 min-h-[300vh] relative">

                {/* Visual / Clock (Sticky) */}
                <div className="hidden md:flex flex-col items-center justify-center sticky top-0 h-screen">
                    {/* Clock UI - Light Mode */}
                    <div className="relative w-80 h-80 rounded-full border-[6px] border-slate-100 bg-white flex items-center justify-center shadow-2xl">
                        {/* Clock Ticks */}
                        {Array.from({ length: 12 }).map((_, i) => (
                            <div
                                key={i}
                                className="absolute w-1 h-3 bg-slate-300 top-2 left-1/2 -translate-x-1/2 origin-[0_150px] rotate-[30deg]"
                                style={{ transform: `translateX(-50%) rotate(${i * 30}deg) translateY(6px)` }}
                            />
                        ))}

                        {/* Digital Time Display (Dynamic) */}
                        <div className="text-center z-10">
                            <motion.div className="text-5xl font-mono font-bold tracking-widest text-slate-900">
                                <TimeDisplay progress={scrollProgress} />
                            </motion.div>
                            <div className="text-sm text-slate-400 font-mono mt-2 uppercase tracking-wide">Monday Morning</div>
                        </div>

                        {/* Progress Ring */}
                        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                            <circle cx="160" cy="160" r="150" fill="none" stroke="#F1F5F9" strokeWidth="4" />
                            <motion.circle
                                cx="160" cy="160" r="150"
                                fill="none" stroke="#3B82F6" strokeWidth="4"
                                strokeDasharray="942"
                                style={{ strokeDashoffset: useTransform(scrollProgress, [0, 1], [942, 0]) }} // 2*PI*150 = 942
                            />
                        </svg>
                    </div>
                </div>

                {/* Steps (Scrolling) */}
                <div className="py-[50vh] space-y-[40vh]">
                    {steps.map((step, index) => (
                        <StepCard
                            key={index}
                            step={step}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function TimeDisplay({ progress }: { progress: any }) {
    // A simple visual trick: map 0-1 to minutes added to 9:00
    // We want 9:00 -> 9:15 over the scroll
    const updateTime = (val: number) => {
        const startMinutes = 9 * 60;
        const totalMinutes = 15; // 15 mins span
        const currentTotal = startMinutes + (val * totalMinutes);

        const hours = Math.floor(currentTotal / 60);
        const minutes = Math.floor(currentTotal % 60);
        return `0${hours}:${minutes < 10 ? '0' : ''}${minutes}`;
    };

    return (
        <motion.span>
            {useTransform(progress, (v: number) => updateTime(v))}
        </motion.span>
    )
}

function StepCard({ step, index }: { step: any, index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ margin: "-40% 0px -40% 0px" }}
            transition={{ duration: 0.5 }}
            className={`p-8 rounded-2xl bg-white border ${step.border} shadow-lg hover:shadow-xl transition-all`}
        >
            <div className={`text-sm font-bold font-mono mb-4 ${step.color} ${step.bg} px-3 py-1.5 rounded-full w-fit flex items-center gap-2`}>
                {step.icon}
                {step.time}
            </div>
            <h3 className="text-3xl font-bold mb-3 text-slate-900">{step.title}</h3>
            <p className="text-lg text-slate-500 leading-relaxed">
                {step.desc}
            </p>
        </motion.div>
    );
}
