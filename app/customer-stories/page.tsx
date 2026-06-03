"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/navbar";
import { CheckCircle2, TrendingUp, ArrowRight } from "lucide-react";

export default function CustomerStoriesPage() {
    return (
        <main className="bg-white min-h-screen text-slate-900 selection:bg-blue-100">
            <Navbar theme="light" />

            {/* Simple Hero */}
            <section className="relative pt-40 pb-32 px-6 max-w-7xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 mb-8"
                >
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                    <span className="text-xs font-bold tracking-widest uppercase text-slate-600">Driven by Results</span>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="relative inline-block mb-6"
                >
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-slate-900 z-10 relative">
                        Real Work. <span className="opacity-20 text-slate-300 mx-2">|</span> <span className="text-blue-600 relative inline-block">
                            Real Impact.
                            {/* Visual Connector Underline */}
                            <svg className="absolute w-full h-4 -bottom-2 left-0 text-blue-200" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                            </svg>
                        </span>
                    </h1>
                </motion.div>

                <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-20">
                    See how we engineer success for healthcare pioneers, enterprise leaders, and fintech innovators.
                </p>

                {/* Improved Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-blue-400 to-blue-600"></div>
                    <div className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Scroll</div>
                </motion.div>
            </section>

            {/* Stories Grid */}
            <div className="flex flex-col gap-32 pb-40">
                {/* Story 1: My Healing Mate */}
                <StorySection
                    title="Crafting a Comprehensive Patient Wellness Platform (My Healing Mate)"
                    image="/assets/my-healing-mate-ui.png"
                    vision="A forward-thinking Digital Health Pioneer aimed to create an intuitive and comprehensive digital platform to enhance patient well-being, support ongoing recovery processes, and improve engagement between patients and care providers."
                    approach="We undertook the end-to-end development of their flagship Platform. This involved everything from user experience (UX) design for web and mobile applications (iOS, Android), to building a scalable backend infrastructure."
                    impact="A market-leading patient care and wellness management solution that significantly improved user engagement, provided vital support tools for patients, and streamlined care coordination."
                    imageAlign="right"
                />

                {/* Story 2: Cloud Infrastructure */}
                <StorySection
                    title="Enabling a Global Software Leader with Scalable Cloud Infrastructure"
                    image="/assets/cloud-dashboard.png"
                    vision="A leading provider of industry-specific software needed to ensure their solutions were delivered to global enterprise clients with maximum reliability, security, and scalability via the cloud."
                    approach="Our team took full responsibility for provisioning, maintaining, and managing the complex AWS cloud infrastructure. We created tailored, secure, and highly available cloud environments using Infrastructure-as-Code."
                    impact="Enabled the client to confidently deliver critical software solutions to demanding enterprise customers worldwide, ensuring high uptime, robust security, and seamless scalability."
                    imageAlign="left"
                    bgColor="bg-slate-50"
                    hideLogo={true} // Activate Privacy Mask
                />

                {/* Story 3: FinTech */}
                <StorySection
                    title="Enabling a FinTech Startup with Secure, Cloud-Native Architecture"
                    image="/assets/fintech-dashboard.png"
                    vision="An ambitious FinTech startup needed to rapidly build and deploy a secure, highly compliant, and scalable platform to launch their innovative financial service and meet stringent regulatory requirements."
                    approach="We designed the complete cloud architecture on AWS with security and compliance embedded from the ground up. Our team implemented robust DevOps best practices for automated builds, testing, and smooth deployments."
                    impact="The startup successfully launched their platform on schedule, achieved critical security certifications swiftly, and established a scalable, cost-effective operational foundation."
                    imageAlign="right"
                    hideLogo={true} // Activate Privacy Mask
                />
            </div>

            {/* Footer */}
            <footer className="py-12 border-t border-slate-100 bg-white">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-slate-500 text-sm font-medium">
                        &copy; 2026 DHIRA Software Labs Pvt. Ltd. All rights reserved.
                    </p>
                </div>
            </footer>
        </main>
    );
}

function StorySection({ title, image, vision, approach, impact, imageAlign, bgColor = "bg-white", hideLogo = false }: any) {
    const isRight = imageAlign === "right";

    return (
        <section className={`py-20 px-6 ${bgColor}`}>
            <div className={`max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24 ${isRight ? "" : "lg:flex-row-reverse"}`}>

                {/* Text Content Side */}
                <motion.div
                    initial={{ opacity: 0, x: isRight ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="flex-1 space-y-10"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-[1.1]">
                        {title}
                    </h2>

                    {/* Clubbed Vision & Approach List */}
                    <div className="space-y-8">
                        {/* Vision */}
                        <div className="flex gap-4">
                            <div className="mt-1 flex-shrink-0">
                                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                                    <CheckCircle2 size={14} className="text-emerald-600" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-900 mb-2">The Client’s Vision:</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {vision}
                                </p>
                            </div>
                        </div>

                        {/* Approach */}
                        <div className="flex gap-4">
                            <div className="mt-1 flex-shrink-0">
                                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                                    <CheckCircle2 size={14} className="text-emerald-600" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-900 mb-2">DHIRA’s Product Engineering Approach:</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {approach}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Highlighted Impact Card */}
                    <div className="relative p-8 rounded-2xl bg-slate-900 text-white shadow-xl overflow-hidden group">
                        <div className="absolute top-0 right-0 p-24 bg-blue-500/20 rounded-full blur-[50px] group-hover:bg-blue-500/30 transition-colors"></div>

                        <div className="flex gap-4 relative z-10">
                            <div className="mt-1 flex-shrink-0">
                                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                                    <TrendingUp size={16} className="text-emerald-400" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-white mb-2">The Value Delivered:</h3>
                                <p className="text-slate-300 leading-relaxed font-light">
                                    {impact}
                                </p>
                            </div>
                        </div>
                    </div>

                </motion.div>

                {/* Full Image Visual Side */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 w-full"
                >
                    <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-100 bg-white p-2">
                        {/* Browser Chrome/Header for Realism */}
                        <div className="h-8 bg-slate-50 border-b border-slate-100 flex items-center gap-2 px-4 mb-0 rounded-t-xl relative">
                            <div className="w-3 h-3 rounded-full bg-rose-400/80"></div>
                            <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
                            <div className="w-3 h-3 rounded-full bg-emerald-400/80"></div>
                        </div>

                        <div className="relative">
                            <Image
                                src={image}
                                alt={title}
                                width={1200}
                                height={800}
                                className="w-full h-auto object-cover"
                            />

                            {/* Privacy Mask for Copyright Protection */}
                            {hideLogo && (
                                <div className="absolute top-4 left-6 w-48 h-12 bg-white/10 backdrop-blur-xl border border-white/20 shadow-sm rounded-lg flex items-center justify-center">
                                    <span className="text-[10px] font-bold text-slate-700/50 uppercase tracking-widest bg-white/80 px-2 py-1 rounded">Confidential Client</span>
                                </div>
                            )}
                        </div>

                    </div>
                </motion.div>

            </div>
        </section>
    );
}
