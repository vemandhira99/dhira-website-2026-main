"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONTENT } from "@/lib/content";

export function Footer() {
    return (
        <footer className="relative bg-slate-950 w-full overflow-hidden border-t border-white/5">
            {/* 
        --------------------------------------------------------------------------------
        ZONE 1: The "Pre-Footer" CTA
        --------------------------------------------------------------------------------
      */}
            <div className="relative border-b border-white/10">
                <div className="absolute inset-0 w-full h-full bg-slate-950">
                    <div className="absolute inset-0 w-full h-full bg-grid-white/[0.05] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
                    {/* Fading out grid at edges */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-l from-slate-950/50 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/50 to-transparent"></div>
                </div>

                <div className="relative pt-24 pb-24 px-4 md:px-6 z-10 container mx-auto text-center">
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6 font-heading">
                        {CONTENT.footer.preFooter.heading.start} <span className="text-slate-500">{CONTENT.footer.preFooter.heading.end}</span>
                    </h2>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                        {CONTENT.footer.preFooter.subtext[0]}
                        <br className="hidden md:block" />
                        {CONTENT.footer.preFooter.subtext[1]}
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <button className="group bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] hover:scale-[1.02] flex items-center gap-3">
                            {CONTENT.footer.preFooter.cta}
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                        <button className="text-slate-300 hover:text-white px-8 py-4 font-medium transition-colors flex items-center gap-2">
                            {CONTENT.footer.preFooter.secondaryCta}
                        </button>
                    </div>
                </div>
            </div>

            {/* 
        --------------------------------------------------------------------------------
        ZONE 2: The Navigation Grid (4 Columns)
        --------------------------------------------------------------------------------
      */}
            <div className="container mx-auto px-4 md:px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">

                    {/* Column 1: Brand */}
                    <div className="flex flex-col items-start gap-4">
                        <div className="flex items-center gap-2">
                            {/* Logo Placeholder */}
                            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold">
                                D
                            </div>
                            <span className="text-white font-bold text-xl tracking-tight">{CONTENT.footer.columns.brand.name}</span>
                        </div>
                        <p className="text-slate-500 leading-relaxed max-w-[240px]">
                            {CONTENT.footer.columns.brand.description}
                        </p>

                        {/* Status Indicator */}
                        <div className="mt-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-emerald-500/80 text-xs font-medium uppercase tracking-wide">
                                {CONTENT.footer.columns.brand.status}
                            </span>
                        </div>
                    </div>

                    {/* Columns 2-3: Links */}
                    <div>
                        <h3 className="uppercase tracking-widest text-slate-600 font-mono text-xs font-bold mb-6">
                            {CONTENT.footer.columns.platform.title}
                        </h3>
                        <ul className="space-y-3">
                            {CONTENT.footer.columns.platform.links.map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="uppercase tracking-widest text-slate-600 font-mono text-xs font-bold mb-6">
                            {CONTENT.footer.columns.company.title}
                        </h3>
                        <ul className="space-y-3">
                            {CONTENT.footer.columns.company.links.map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Compliance & Trust */}
                    <div className="flex flex-col gap-6">
                        <h3 className="uppercase tracking-widest text-slate-600 font-mono text-xs font-bold">
                            {CONTENT.footer.columns.recognition.title}
                        </h3>
                        <div className="flex gap-4">
                            <div className="w-12 h-12 border border-white/20 rounded flex items-center justify-center bg-white/5 opacity-50 hover:opacity-100 transition-opacity" title="Startup India">
                                {/* Placeholder Badge */}
                                <div className="w-6 h-6 border-2 border-white/30 rounded-sm"></div>
                            </div>
                            <div className="w-12 h-12 border border-white/20 rounded flex items-center justify-center bg-white/5 opacity-50 hover:opacity-100 transition-opacity" title="MSME">
                                {/* Placeholder Badge */}
                                <div className="w-6 h-6 border-2 border-white/30 rounded-full"></div>
                            </div>
                            <div className="w-12 h-12 border border-white/20 rounded flex items-center justify-center bg-white/5 opacity-50 hover:opacity-100 transition-opacity" title="ISO">
                                {/* Placeholder Badge */}
                                <div className="w-6 h-6 border-2 border-white/30 rotate-45"></div>
                            </div>
                        </div>
                        <p className="text-slate-600 text-xs leading-relaxed">
                            {CONTENT.footer.columns.recognition.description}
                        </p>
                    </div>
                </div>
            </div>

            {/* 
        --------------------------------------------------------------------------------
        ZONE 3: The Copyright Strip (Bottom)
        --------------------------------------------------------------------------------
      */}
            <div className="container mx-auto px-4 md:px-6">
                <div className="py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600 gap-4">
                    <div className="flex flex-col md:flex-row items-center gap-1 text-center md:text-left">
                        <span>{CONTENT.footer.copyright.text}</span>
                        <span className="hidden md:inline">{CONTENT.footer.copyright.reserved}</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <Link href={CONTENT.footer.copyright.links[0].href} className="hover:text-slate-400 transition-colors">{CONTENT.footer.copyright.links[0].label}</Link>
                        <Link href={CONTENT.footer.copyright.links[1].href} className="hover:text-slate-400 transition-colors">{CONTENT.footer.copyright.links[1].label}</Link>
                        <span className="flex items-center gap-1">
                            {CONTENT.footer.copyright.madeIn}
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
