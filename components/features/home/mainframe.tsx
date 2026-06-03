"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTENT } from '@/lib/content';
import {
    AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, ReferenceLine,
    RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
    BarChart, Bar, Cell, Legend
} from 'recharts';
import { Activity, ShieldCheck, Database, Server, Cloud, Cpu, AlertTriangle, ArrowRight, Zap, RefreshCw, BarChart3, Radio, Share2, Download, Settings, ArrowUp, Globe } from 'lucide-react';

// ----------------------------------------------------------------------
// DATA: Daily Gross Margin (Real Dates)
// ----------------------------------------------------------------------
const dailyMarginData = Array.from({ length: 37 }, (_, i) => {
    // Generate dates starting from Oct 1
    const date = new Date(2025, 9, 1 + i); // 2025 Oct 1st
    const dayStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    let val = 42 + Math.sin(i / 5) * 2 + (Math.random() * 0.5);

    // Dip simulation for the "Future"
    if (i >= 30) val -= ((i - 30) * 0.8);

    return {
        date: dayStr,
        value: i < 30 ? val : null,
        predicted: i >= 29 ? val : null
    };
});

// ----------------------------------------------------------------------
// DATA: Department Health Radar
// ----------------------------------------------------------------------
const radarData = CONTENT.mainframe.charts.departmentHealth.data;

// ----------------------------------------------------------------------
// DATA: AI Dynamic Pricing Uplift
// ----------------------------------------------------------------------
const pricingData = Array.from({ length: 20 }, (_, i) => ({
    day: `Day ${i + 1}`,
    value: 2000 + Math.random() * 1000,
    isRecovery: i >= 15 // Last 5 bars are recovery actions
}));



const logs = CONTENT.mainframe.logs;

export function Mainframe({ onReady }: { onReady?: () => void }) {
    const [booted, setBooted] = useState(false);
    const [chatStep, setChatStep] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setBooted(true);
            if (onReady) onReady();
            runChatSequence();
        }, 500);
        return () => clearTimeout(timer);
    }, [onReady]);

    const runChatSequence = async () => {
        // Reset to start
        setChatStep(0);
        await new Promise(r => setTimeout(r, 500));

        // Step 1: User asks
        setChatStep(1);
        await new Promise(r => setTimeout(r, 1500));

        // Step 2: System analyzes
        setChatStep(2);
        await new Promise(r => setTimeout(r, 3500));

        // Step 3: Insight appears
        setChatStep(3);
        await new Promise(r => setTimeout(r, 1000));

        // Step 4: (Optional intermediate step allowed for breathing room)
        setChatStep(4);
        await new Promise(r => setTimeout(r, 800));

        // Step 5: Action Button
        setChatStep(5);

        // Wait significantly so user can read everything before reset
        await new Promise(r => setTimeout(r, 8000));

        // Triger Fade Out (Visual cleanup)
        // We will just restart the loop, which starts with setChatStep(0)
        runChatSequence();
    };

    return (
        <section className="relative min-h-screen pt-32 pb-24 flex items-center justify-center overflow-hidden bg-slate-50">
            {/* 
                Visual Unity Bridge: 
                - Light Crystal Theme (White/Blue)
                - Ambient Mesh Gradient connects.
            */}
            <div className="absolute inset-0 bg-slate-50/50">
                <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)`, backgroundSize: '4rem 4rem', opacity: 0.2 }} />

                {/* Visual Connection: The "Beam" from Hero */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-slate-300 to-transparent" />

                {/* Ambient Glows behind the dashboard - ENHANCED VIBRANCY */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[60vh] bg-dhira-royal/5 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[40vw] h-[40vh] bg-dhira-gold/5 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }} />
            </div>



            <motion.div
                initial={{ scaleY: 1, opacity: 1 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="relative z-10 w-full max-w-[95vw] min-h-[600px] h-[80vh] glass shadow-[0_20px_50px_-12px_rgba(15,23,42,0.1)] overflow-hidden rounded-3xl flex flex-col md:flex-row ring-1 ring-slate-200/50"
            >
                {/* Crystal Sheen Overlay */}
                <div className="absolute inset-[-50%] w-[200%] h-[200%] pointer-events-none z-20 animate-sheen op-40" style={{ background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.6) 45%, rgba(255,255,255,0.0) 50%)' }} />

                {/* ------------------------------------------------------
                    ZONE A: The "Unified Truth" Engine (Left 70%)
                   ------------------------------------------------------ */}
                <div className="flex-[7] relative flex flex-col border-r border-slate-200/60 bg-white/40">

                    {/* Header: Pipeline + Live Status */}
                    <div className="absolute top-6 left-6 right-6 z-30 flex justify-between items-start pointer-events-none">

                        {/* The Pipeline Row */}
                        <div className="flex items-center">
                            <div className="relative group bg-white border border-slate-200 px-3 py-1.5 rounded-full flex items-center gap-2 mr-8 shadow-[0_2px_8px_-1px_rgba(0,0,0,0.08)]">
                                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse shadow-[0_0_8px_rgba(37,99,235,0.5)]" />
                                <span className="text-[11px] font-bold text-slate-800 tracking-wide font-heading">{CONTENT.mainframe.header.sources[0]}</span>
                                <div className="absolute left-full top-1/2 w-8 h-[1px] bg-indigo-200">
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-indigo-500 animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite]" />
                                </div>
                            </div>

                            {/* Salesforce */}
                            <div className="relative group bg-white border border-slate-200 px-3 py-1.5 rounded-full flex items-center gap-2 mr-8 shadow-[0_2px_8px_-1px_rgba(0,0,0,0.08)]">
                                <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse shadow-[0_0_8px_rgba(14,165,233,0.5)]" />
                                <span className="text-[11px] font-bold text-slate-800 tracking-wide font-heading">{CONTENT.mainframe.header.sources[1]}</span>
                                <div className="absolute left-full top-1/2 w-8 h-[1px] bg-sky-200" />
                            </div>

                            {/* Oracle */}
                            <div className="relative group bg-white border border-slate-200 px-3 py-1.5 rounded-full flex items-center gap-2 mr-8 shadow-[0_2px_8px_-1px_rgba(0,0,0,0.08)]">
                                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
                                <span className="text-[11px] font-bold text-slate-800 tracking-wide font-heading">{CONTENT.mainframe.header.sources[2]}</span>
                                <div className="absolute left-full top-1/2 w-8 h-[1px] bg-rose-200" />
                            </div>

                            {/* Unified Hub Text with LIVE Badge */}
                            <div className="pl-6 border-l-2 border-slate-100 flex items-center gap-3">
                                <h3 className="text-sm font-bold text-slate-900 font-heading tracking-tight">{CONTENT.mainframe.header.unifiedLabel}</h3>
                                <div className="bg-rose-50 border border-rose-100 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 shadow-sm">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                                    </span>
                                    <span className="text-[10px] font-bold text-rose-600 tracking-wider font-heading">{CONTENT.mainframe.header.liveBadge}</span>
                                </div>
                            </div>
                        </div>

                        {/* Trust Badge */}
                        <div className="flex items-center gap-3 bg-white/90 backdrop-blur-md border border-slate-200 px-5 py-2.5 rounded-2xl shadow-[0_4px_12px_-2px_rgba(0,0,0,0.08)]">
                            <ShieldCheck className="w-5 h-5 text-emerald-500" />
                            <div className="text-right leading-tight">
                                <div className="text-sm font-bold text-slate-900 font-heading">{CONTENT.mainframe.header.confidence}</div>
                                <div className="text-[10px] text-slate-500 font-medium">{CONTENT.mainframe.header.verifiedTime}</div>
                            </div>
                        </div>
                    </div>

                    {/* Chart A: Daily Gross Margin (Top 65%) */}
                    <div className="h-[65%] relative pt-24 px-8 pb-4 flex flex-col border-b border-slate-200/60">
                        {/* Chart Header - Enhanced */}
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gradient-to-br from-dhira-royal to-blue-700 rounded-xl shadow-lg shadow-dhira-royal/20">
                                    <Activity className="w-4 h-4 text-white" />
                                </div>
                                <h2 className="text-sm font-bold text-slate-900 tracking-tight font-heading">{CONTENT.mainframe.charts.grossMargin.title}</h2>
                            </div>

                            {/* Legend */}
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-dhira-royal"></div>
                                    <span className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider">{CONTENT.mainframe.charts.grossMargin.legend.historical}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-1 bg-rose-500 rounded-full"></div>
                                    <span className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider">{CONTENT.mainframe.charts.grossMargin.legend.forecasted}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 w-full min-h-[200px] relative">
                            {/* Warning Flag */}
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="absolute right-[10%] bottom-[30%] z-20 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-lg text-xs text-rose-700 flex items-center gap-1.5 shadow-sm backdrop-blur-sm font-semibold">
                                <AlertTriangle className="w-3.5 h-3.5 text-rose-500" /> {CONTENT.mainframe.charts.grossMargin.warning.label}
                            </motion.div>

                            <ResponsiveContainer width="100%" height={250}>
                                <AreaChart data={dailyMarginData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorMargin" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis
                                        dataKey="date"
                                        stroke="#94a3b8"
                                        fontSize={11}
                                        tickLine={false}
                                        axisLine={false}
                                        interval={4}
                                        tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-inter)' }}
                                    />
                                    <YAxis
                                        domain={[38, 47]}
                                        stroke="#94a3b8"
                                        fontSize={11}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => `$${value}M`}
                                        tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-inter)' }}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'white',
                                            borderColor: '#e2e8f0',
                                            borderRadius: '12px',
                                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                            padding: '8px 12px',
                                            fontSize: '12px',
                                            fontWeight: 600
                                        }}
                                        formatter={(value: any) => [`$${Number(value).toFixed(1)}M`, 'Margin']}
                                        labelFormatter={(label) => `Date: ${label}`}
                                    />
                                    <ReferenceLine y={45} stroke="#cbd5e1" strokeDasharray="3 3" />
                                    <Area
                                        type="monotone"
                                        dataKey="value"
                                        stroke="hsl(221, 83%, 53%)"
                                        strokeWidth={3}
                                        fill="url(#colorMargin)"
                                        activeDot={{ r: 6, strokeWidth: 0, fill: '#4f46e5' }}
                                    />
                                    <Area type="monotone" dataKey="predicted" stroke="#f43f5e" strokeWidth={3} strokeDasharray="4 4" fill="transparent" className="animate-pulse" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Bottom Context Grid (35%) */}
                    <div className="h-[35%] flex border-t border-slate-50">
                        {/* Chart B: Data Health Radar */}
                        <div className="flex-1 border-r border-slate-200/60 p-6 relative bg-slate-50/30">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-1.5 bg-gradient-to-br from-sky-500 to-sky-600 rounded-lg shadow-md shadow-sky-500/20">
                                    <Radio className="w-3.5 h-3.5 text-white" />
                                </div>
                                <h3 className="text-sm font-bold text-slate-900 tracking-tight font-heading">{CONTENT.mainframe.charts.departmentHealth.title}</h3>
                            </div>
                            <div className="w-full h-full min-h-[150px] pt-2">
                                <ResponsiveContainer width="100%" height={150}>
                                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                        <PolarGrid stroke="#e2e8f0" />
                                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-inter)' }} />
                                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                        <Radar name="Health" dataKey="A" stroke="#0ea5e9" strokeWidth={3} fill="#0ea5e9" fillOpacity={0.2} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded text-[10px] text-rose-700 font-bold shadow-sm">
                                {CONTENT.mainframe.charts.departmentHealth.alert}
                            </div>
                        </div>

                        {/* Chart C: AI Dynamic Pricing Uplift - Fixed Height */}
                        <div className="flex-1 p-6 relative flex flex-col bg-slate-50/30">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-1.5 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg shadow-md shadow-emerald-500/20">
                                    <Zap className="w-3.5 h-3.5 text-white" />
                                </div>
                                <h3 className="text-sm font-bold text-slate-900 tracking-tight font-heading">{CONTENT.mainframe.charts.pricing.title}</h3>
                            </div>

                            <div className="mb-2">
                                <div className="text-3xl font-bold text-emerald-600 tracking-tight font-mono tabular-nums">
                                    {CONTENT.mainframe.charts.pricing.stat}
                                </div>
                                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">{CONTENT.mainframe.charts.pricing.statLabel}</span>
                            </div>

                            <div className="flex-1 w-full min-h-[100px]">
                                <ResponsiveContainer width="100%" height={100}>
                                    <BarChart data={pricingData} barGap={2} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#10b981" stopOpacity={1} />
                                                <stop offset="100%" stopColor="#10b981" stopOpacity={0.6} />
                                            </linearGradient>
                                            <linearGradient id="slateGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#cbd5e1" stopOpacity={1} />
                                                <stop offset="100%" stopColor="#cbd5e1" stopOpacity={0.4} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis
                                            dataKey="day"
                                            stroke="#94a3b8"
                                            fontSize={9}
                                            tickLine={false}
                                            axisLine={false}
                                            interval={4}
                                            tick={{ fill: '#64748b', fontSize: 9, fontWeight: 600 }}
                                        />
                                        <Tooltip
                                            cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                                            contentStyle={{ backgroundColor: 'white', borderColor: '#e2e8f0', color: '#0f172a', fontSize: '12px', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', fontWeight: 600, padding: '8px 12px' }}
                                            formatter={(value) => [`$${Number(value).toFixed(0)}`, 'Saved']}
                                        />
                                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                            {pricingData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.isRecovery ? "url(#emeraldGradient)" : "url(#slateGradient)"} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Legend for AI Pricing */}
                            <div className="flex items-center justify-center gap-4 mt-2">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-3 h-3 rounded bg-slate-300"></div>
                                    <span className="text-[9px] font-semibold text-slate-600 uppercase tracking-wider">{CONTENT.mainframe.charts.pricing.legend.baseline}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-3 h-3 rounded bg-emerald-500"></div>
                                    <span className="text-[9px] font-semibold text-slate-600 uppercase tracking-wider">{CONTENT.mainframe.charts.pricing.legend.optimized}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Zone C: The Guardian (Bottom Ticker) - God Tier Polish */}
                    <div className="absolute bottom-0 left-0 right-0 h-9 bg-slate-50/90 backdrop-blur-xl border-t border-slate-200 flex items-center overflow-hidden z-50 group hover:bg-white transition-colors">
                        <div className="flex whitespace-nowrap animate-[shimmer_120s_linear_infinite] px-4 group-hover:[animation-play-state:paused] opacity-100">
                            {[...logs, ...logs].map((log, i) => (
                                <span key={i} className="text-[11px] font-mono text-slate-600 mr-16 flex items-center tracking-tight font-semibold">
                                    <span className={`w-2 h-2 rounded-full mr-3 ${log.includes("Active") || log.includes("ACTIVE") ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`} />
                                    {log}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ------------------------------------------------------
                    ZONE B: The "Executive View" (Right 30%)
                   ------------------------------------------------------ */}
                <div className="flex-[3] bg-white/60 backdrop-blur-xl flex flex-col border-l border-slate-200/60 relative z-30">

                    {/* Executive Header - Right Aligned Profile */}
                    <div className="h-20 border-b border-slate-200/60 flex items-center justify-end px-6 gap-4 bg-white/40">

                        {/* Actions */}
                        <div className="flex items-center gap-1">
                            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors"><Share2 className="w-4 h-4" /></button>
                            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors"><Download className="w-4 h-4" /></button>
                            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors"><Settings className="w-4 h-4" /></button>
                        </div>

                        {/* Profile */}
                        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                            <div className="text-right hidden xl:block">
                                <div className="text-sm font-bold text-slate-900 font-heading">{CONTENT.mainframe.profile.name}</div>
                                <div className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">{CONTENT.mainframe.profile.role}</div>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-indigo-500/20 ring-2 ring-white">
                                {CONTENT.mainframe.profile.initials}
                            </div>
                        </div>
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 p-6 flex flex-col gap-6 overflow-hidden relative">
                        <AnimatePresence>
                            {chatStep >= 1 && (
                                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="self-end bg-indigo-50 border border-indigo-100 p-4 rounded-2xl rounded-tr-sm text-sm text-slate-800 max-w-[90%] shadow-sm font-medium">
                                    {CONTENT.mainframe.chat.userQuery}
                                </motion.div>
                            )}
                        </AnimatePresence>
                        <AnimatePresence>
                            {chatStep === 2 && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, height: 0 }} className="flex items-center gap-3 text-xs text-indigo-600 font-mono animate-pulse font-semibold">
                                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                    {CONTENT.mainframe.chat.processing}
                                </motion.div>
                            )}
                        </AnimatePresence>
                        <AnimatePresence>
                            {chatStep >= 3 && (
                                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="self-start bg-white border border-slate-200 p-5 rounded-3xl rounded-tl-sm text-sm text-slate-700 max-w-[95%] shadow-[0_4px_12px_-2px_rgba(0,0,0,0.05)]">
                                    <div className="flex items-start gap-3">
                                        <div className="p-1.5 bg-amber-50 rounded-full shrink-0">
                                            <Zap className="w-4 h-4 text-amber-500 mt-0.5" />
                                        </div>
                                        <div className="leading-relaxed">
                                            <p><span className="font-semibold text-slate-900">{CONTENT.mainframe.chat.insight.intro}</span> {CONTENT.mainframe.chat.insight.highlight
                                                && <span className="text-rose-600 font-bold bg-rose-50 px-1 rounded">{CONTENT.mainframe.chat.insight.highlight}</span>} {CONTENT.mainframe.chat.insight.detail}</p>
                                        </div>
                                    </div>
                                    <div className="mt-4 pt-3 border-t border-slate-100 flex gap-3">
                                        <button className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5 transition-colors bg-indigo-50 px-3 py-1.5 rounded-full">
                                            <Share2 className="w-3.5 h-3.5" /> Share Insight
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <AnimatePresence>
                            {chatStep >= 5 && (
                                <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-auto w-full group relative overflow-hidden bg-indigo-600 hover:bg-indigo-700 text-white p-5 rounded-2xl transition-all shadow-xl shadow-indigo-600/20">
                                    <div className="relative z-10 flex items-center justify-between">
                                        <div className="text-left">
                                            <div className="text-[10px] text-indigo-200 uppercase tracking-wider mb-1 font-bold">{CONTENT.mainframe.chat.action.label}</div>
                                            <div className="text-sm font-bold">{CONTENT.mainframe.chat.action.value}</div>
                                        </div>
                                        <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition-colors">
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite]" />
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Input Area (Functional Style) */}
                    <div className="p-4 border-t border-slate-200/60">
                        <div className="w-full bg-white border border-slate-200 rounded-xl flex items-center p-2 gap-2 transition-colors focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-50 shadow-sm">
                            <input
                                type="text"
                                placeholder={CONTENT.mainframe.chat.placeholder}
                                className="bg-transparent border-none outline-none text-sm text-slate-800 w-full placeholder:text-slate-400 px-2 font-medium"
                                disabled
                            />
                            <button className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors shadow-lg shadow-indigo-600/30">
                                <ArrowUp className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

            </motion.div>
        </section>
    );
}
