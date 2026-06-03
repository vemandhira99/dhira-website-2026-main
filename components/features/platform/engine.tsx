"use client";

import { motion } from "framer-motion";
import {
    Layers,
    ShieldCheck,
    Zap,
    MonitorSmartphone,
    Database,
    Workflow
} from "lucide-react";

const ENGINE_FEATURES = [
    {
        title: "Holistic Integration by Design",
        description: "Vertically integrated modules that eliminate silos and ensure seamless flow from source to insight.",
        icon: Workflow
    },
    {
        title: "Open & Adaptable Architecture",
        description: "Cloud-agnostic deployment (AWS, Azure, On-Prem) with 100% data residency.",
        icon: Database
    },
    {
        title: "Intuitive for Every Stakeholder",
        description: "Empowering leaders and scientists via conversational AI and drag-and-drop interfaces.",
        icon: MonitorSmartphone
    },
    {
        title: "Engineered for Enterprise Scale",
        description: "High-performance backbone designed for population-scale workloads and sub-second query speeds.",
        icon: Zap
    },
    {
        title: "Direct & Rapid Path to Insights",
        description: "Automated narratives and visual self-service tools that turn complexity into clarity in seconds.",
        icon: Layers
    },
    {
        title: "Foundation of Inherent Trust",
        description: "Baked-in security, end-to-end lineage, and audit-ready governance.",
        icon: ShieldCheck
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function AkashicEngine() {
    return (
        <section className="relative py-32 bg-[#FDFDFD] overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                {/* Header Area */}
                <div className="max-w-4xl mb-20 text-left">
                    <h2
                        className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-slate-900"
                    >
                        The Intelligence Engine: <span className="text-[#D4AF37]">Akashic™</span>
                    </h2>
                    <h3
                        className="text-xl md:text-2xl font-medium text-slate-500 mb-8 tracking-tight leading-relaxed"
                    >
                        A Data & AI Platform that works the way your business thinks.
                    </h3>
                    <p
                        className="text-lg text-slate-600 leading-relaxed max-w-2xl font-light"
                    >
                        Imagine tapping into your entire organizational memory with a single question...
                        Akashic is the <span className="font-semibold text-slate-900 italic">&apos;sophisticated engine under the hood&apos;</span> that handles the heavy lifting of data orchestration.
                    </p>
                </div>

                {/* 2x3 Bento Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {ENGINE_FEATURES.map((feature, idx) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={idx}
                                variants={cardVariants}
                                whileHover={{
                                    scale: 1.02,
                                    borderColor: "rgba(34, 211, 238, 0.5)", // Intelligent Cyan
                                    boxShadow: "0 0 30px rgba(34, 211, 238, 0.1)"
                                }}
                                className="group p-8 rounded-[2.5rem] border border-slate-200/60 bg-white/70 backdrop-blur-xl transition-all duration-500 flex flex-col items-start text-left relative overflow-hidden"
                            >
                                {/* Subtle Inner Glow on Hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/5 flex items-center justify-center mb-6 group-hover:bg-cyan-500/10 transition-colors duration-500">
                                    <Icon className="w-5 h-5 text-[#D4AF37] group-hover:text-cyan-600 transition-colors duration-500" strokeWidth={1.5} />
                                </div>
                                <h4 className="text-[17px] font-medium text-slate-900 mb-4 tracking-tight font-sans">
                                    {feature.title}
                                </h4>
                                <p className="text-[14px] leading-relaxed text-[#999] font-light font-sans">
                                    {feature.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
