import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/layout/navbar";
import { IntelligenceHero } from "@/components/features/mission/intelligence-hero";
import { JourneyTimeline } from "@/components/features/mission/journey-timeline";
import { EnablersSection } from "@/components/features/mission/enablers-section";
import { Users, Globe, Sparkles, TrendingUp, Trophy, Award } from "lucide-react";

export const metadata: Metadata = {
    title: "Mission | DHIRA",
    description: "Driving Intelligent Transformation in public and private organizations around the world.",
};

export default function MissionPage() {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200">
            <Navbar theme="light" />

            {/* 1. Hero Section */}
            <IntelligenceHero />

            {/* 2. Mission & Governance */}
            <section className="py-20 bg-white border-b border-slate-100">
                <div className="max-w-5xl mx-auto px-6 text-center space-y-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-light leading-relaxed text-slate-800">
                            Our mission is to deliver <span className="font-bold text-slate-900">Intelligent Transformation</span> — combining strategy, product engineering, and AI — so institutions can act with <span className="text-blue-600 font-medium">speed, trust, and accountability</span>.
                        </h2>
                    </div>
                    <div className="max-w-3xl mx-auto">
                        <div className="flex items-start justify-center gap-4 opacity-80">
                            <span className="text-2xl text-blue-300 font-serif italic">"</span>
                            <p className="text-lg text-slate-600 leading-relaxed font-light italic">
                                By “governance” we mean the policies, systems, and auditable processes that make data-driven decisions fair, transparent, and compliant.
                            </p>
                            <span className="text-2xl text-blue-300 font-serif italic">"</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Core Offerings */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Strategic Advisory",
                                desc: "Roadmaps, governance design, and KPI-driven transformation planning that align AI to mission outcomes.",
                                icon: Award
                            },
                            {
                                title: "Engineering @Scale",
                                desc: "Population-grade product engineering and cloud-native deployments proven in national programs and high-concurrency environments.",
                                icon: Globe
                            },
                            {
                                title: "AI Solutions & Accelerators",
                                desc: "Pre-built, industry-ready AI accelerators that cut time-to-value and de-risk production deployments.",
                                icon: Sparkles
                            }
                        ].map((offering) => (
                            <div key={offering.title} className="bg-white p-10 rounded-[2rem] shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
                                <div className="w-14 h-14 bg-blue-50 rounded-2xl mb-8 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                                    <offering.icon size={28} className="text-blue-600 group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4">{offering.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{offering.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Proof Bar */}
            <section className="py-16 bg-white border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-4 mb-2">
                                <Trophy size={24} className="text-amber-500" />
                                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Impact & Trust</span>
                            </div>
                            <p className="text-xl md:text-2xl font-medium text-slate-900 leading-snug">
                                Trusted in national programs and pilots impacting <span className="text-blue-600 font-bold">18M+ citizens</span>. <span className="text-slate-500 font-light">Recognized by Startup India; winners of national AI challenges.</span>
                            </p>
                        </div>
                        <div className="flex items-center gap-8 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all">
                            <div className="flex items-center gap-3 border px-4 py-2 rounded-lg bg-slate-50">
                                <TrendingUp size={20} />
                                <span className="font-bold text-sm">Startup India</span>
                            </div>
                            <div className="flex items-center gap-3 border px-4 py-2 rounded-lg bg-slate-50">
                                <Globe size={20} />
                                <span className="font-bold text-sm">MSME Registered</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Journey & Founder */}
            <JourneyTimeline />

            {/* 6. The Enablers (Enterprise 3D) */}
            <EnablersSection />

            {/* 7. Case Study Callouts */}
            <section className="py-24 bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl font-bold mb-12 text-center text-slate-900">Impact in Action</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "AI in Public Health", desc: "High-risk pregnancy prediction & triage (Telangana AI Rising)." },
                            { title: "Multilingual Citizen Services", desc: "Live speech translation (Maha Hackathon)." },
                            { title: "National DPI Deployments", desc: "Citizen services & skilling ecosystems (CoWIN, DIKSHA)." }
                        ].map((study) => (
                            <div key={study.title} className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors">
                                <h3 className="font-bold text-slate-900 mb-3 text-lg">{study.title}</h3>
                                <p className="text-slate-600 mb-6 leading-relaxed text-sm">{study.desc}</p>
                                <a href="#" className="inline-flex items-center text-blue-600 font-bold text-sm hover:text-blue-700 transition-colors">
                                    Read Case Study <TrendingUp size={16} className="ml-2" />
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. CTAs */}
            <section className="py-32 bg-[#020617] text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-indigo-900/20"></div>
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">Ready to move from data to decisions?</h2>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
                        <button className="px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-blue-500/25 w-full sm:w-auto">
                            Talk to us
                        </button>
                        <button className="px-10 py-5 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-lg backdrop-blur-sm border border-white/10 transition-all w-full sm:w-auto">
                            Explore Akashic
                        </button>
                    </div>

                    <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-slate-400 font-medium opacity-60">
                        <span className="flex items-center gap-2"><Award size={16} /> ISO 27001 Certified</span>
                        <span className="flex items-center gap-2"><Globe size={16} /> GDPR Compliant</span>
                    </div>
                </div>
            </section>
        </main>
    );
}


