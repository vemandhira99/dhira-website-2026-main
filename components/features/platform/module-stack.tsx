"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONTENT } from "@/lib/content";
import { cn } from "@/lib/utils";
import {
    Database, Shield, Zap, Layers, Activity, GitBranch, Box, Lock, Search, BarChart3, Cpu,
    ChevronRight, Server, FileText, Globe, ArrowRight
} from "lucide-react";
import { MorphingParticles } from "@/components/ui/morphing-particles";

// --- Types ---

type Module = {
    id: string;
    title: string;
    description: string;
    specs: string[];
};

type LayerConfig = {
    id: string;
    title: string;
    badge: string;
    description: string;
    theme: "emerald" | "violet" | "blue";
    modules: Module[];
};

// --- Theme Config ---

const THEMES = {
    emerald: {
        id: "emerald",
        badgeBg: "bg-emerald-100",
        badgeText: "text-emerald-700",
        title: "text-emerald-900",
        activeTabBg: "bg-emerald-600",
        activeTabText: "text-white",
        inactiveTabBg: "bg-white",
        inactiveTabText: "text-slate-600",
        hoverTabBg: "hover:bg-emerald-50",
        specDot: "bg-emerald-500",
        iconMain: "text-emerald-600",
        activeBorder: "border-emerald-200",
        btnActiveBorder: "border-emerald-500",
        btnActiveShadow: "shadow-emerald-500/20",
        // Particle color - increased opacity for visibility
        particleColor: "rgba(16, 185, 129, 0.8)",
    },
    violet: {
        id: "violet",
        badgeBg: "bg-violet-100",
        badgeText: "text-violet-700",
        title: "text-violet-900",
        activeTabBg: "bg-violet-600",
        activeTabText: "text-white",
        inactiveTabBg: "bg-white",
        inactiveTabText: "text-slate-600",
        hoverTabBg: "hover:bg-violet-50",
        specDot: "bg-violet-500",
        iconMain: "text-violet-600",
        activeBorder: "border-violet-200",
        btnActiveBorder: "border-violet-500",
        btnActiveShadow: "shadow-violet-500/20",
        particleColor: "rgba(139, 92, 246, 0.8)",
    },
    blue: {
        id: "blue",
        badgeBg: "bg-blue-100",
        badgeText: "text-blue-700",
        title: "text-blue-900",
        activeTabBg: "bg-blue-600",
        activeTabText: "text-white",
        inactiveTabBg: "bg-white",
        inactiveTabText: "text-slate-600",
        hoverTabBg: "hover:bg-blue-50",
        specDot: "bg-blue-500",
        iconMain: "text-blue-600",
        activeBorder: "border-blue-200",
        btnActiveBorder: "border-blue-500",
        btnActiveShadow: "shadow-blue-500/20",
        particleColor: "rgba(59, 130, 246, 0.8)",
    },
};

// --- Module Icons & Symbols Map ---
// UNIQUE SYMBOLS FOR EACH MODULE
const MODULE_CONFIG: Record<string, { icon: any, symbol: string }> = {
    // Core (Emerald)
    pipeline: { icon: GitBranch, symbol: "⚡" },      // Connectivity / Flow
    warehouse: { icon: Server, symbol: "📦" },        // Storage / Box
    unstructured: { icon: FileText, symbol: "📄" },   // Document
    workflow: { icon: Activity, symbol: "🔄" },       // Process / Loop

    // Governance (Violet)
    governance: { icon: Shield, symbol: "🛡️" },       // Shield
    "master-data": { icon: Lock, symbol: "🔑" },      // Master / Key

    // Intelligence (Blue)
    ml: { icon: Cpu, symbol: "🧠" },                  // Brain
    insights: { icon: Search, symbol: "👁️" },         // Vision / Eye
    bi: { icon: BarChart3, symbol: "📊" },            // Chart
};

// --- Main Container ---

export default function AkashicModuleStack() {
    const { moduleEcosystem } = CONTENT;

    // Config
    const layers: LayerConfig[] = [
        { id: "layer1", ...moduleEcosystem.layer1, theme: "emerald" },
        { id: "layer2", ...moduleEcosystem.layer2, theme: "violet" },
        { id: "layer3", ...moduleEcosystem.layer3, theme: "blue" },
    ] as LayerConfig[];

    // State
    const [activeLayerIndex, setActiveLayerIndex] = useState<0 | 1 | 2>(0);
    const containerRef = useRef<HTMLDivElement>(null);

    // We need to track the ACTIVE MODULE globally for the sidebar to know what to show
    // Default to first module of first layer
    const [activeModule, setActiveModule] = useState<Module>(layers[0].modules[0]);

    // Sync activeModule when layer changes (if we want to auto-select first option? 
    // Or keep previous if possible? Simpler to select first of new layer)
    useEffect(() => {
        setActiveModule(layers[activeLayerIndex].modules[0]);
    }, [activeLayerIndex]);


    // Scroll Observer
    useEffect(() => {
        const handleScroll = () => {
            const container = containerRef.current;
            if (!container) return;

            const layersEls = document.querySelectorAll('[data-layer-id]');
            let maxVisible = 0;
            let bestIndex = 0;

            layersEls.forEach((el, index) => {
                const rect = el.getBoundingClientRect();
                const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
                if (visibleHeight > maxVisible) {
                    maxVisible = visibleHeight;
                    bestIndex = index;
                }
            });

            if (maxVisible > 0) {
                setActiveLayerIndex(bestIndex as 0 | 1 | 2);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Listen to module clicks
    useEffect(() => {
        const handler = (e: any) => {
            setActiveModule(e.detail.module);
            // We don't need to set layer here, scroll handles layer. 
            // The click is mostly for the right panel update.
        };
        window.addEventListener(MODULE_CHANGE_EVENT, handler);
        return () => window.removeEventListener(MODULE_CHANGE_EVENT, handler);
    }, []);

    // Determine current theme/symbol based on activeModule
    // (We find which layer the activeModule belongs to, OR just pass theme in event)
    // Actually current architecture passes theme in event, but 'activeModule' state alone 
    // doesn't have theme. 
    // Let's rely on 'activeLayerIndex' for the THEME color, but 'activeModule' for the SYMBOL.
    // (Since a user might click a module in a layer that isn't fully scrolled into view? 
    // No, buttons are in the scrolling part. Layer scroll determines index.)

    const layerTheme = THEMES[layers[activeLayerIndex].theme];
    const itemConfig = MODULE_CONFIG[activeModule.id] || { icon: Box, symbol: "❓" };

    return (
        <div ref={containerRef} className="relative w-full bg-slate-50 flex flex-col">

            {/* --- GLOBAL VERTICAL LINE (FIXED SPINE) --- */}
            <div className="absolute left-[24px] md:left-[48px] lg:left-[calc(2rem+24px)] top-0 bottom-0 w-[2px] z-0 hidden lg:block">
                <div className="w-full h-full bg-gradient-to-b from-emerald-300 via-violet-400 to-blue-500 opacity-50" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">

                    {/* --- LEFT COL: Scrolling Layers --- */}
                    <div className="lg:col-span-5 relative pl-4 lg:pl-0">
                        {layers.map((layer, index) => (
                            <LayerSection
                                key={layer.id}
                                layer={layer}
                                index={index}
                            />
                        ))}
                    </div>

                    {/* --- RIGHT COL: Sticky Display (Visuals + Details) --- */}
                    <div className="hidden lg:col-span-7 lg:block">
                        <div className="sticky top-0 h-screen flex items-center justify-center p-10">

                            {/* 1. Particle Background (Interactive) */}
                            {/* REMOVED cursor-none */}
                            <div className="absolute inset-0 z-0 opacity-100 pointer-events-auto">
                                <MorphingParticles
                                    icon={itemConfig.icon}
                                    color={layerTheme.particleColor}
                                    className="w-full h-full"
                                />
                            </div>

                            {/* 2. Content Overlay */}
                            <div className="pointer-events-none relative z-10">
                                <ActiveModuleDisplay
                                    module={activeModule}
                                    theme={layerTheme}
                                    icon={itemConfig.icon}
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

// --- Layer Section ---

const LayerSection = ({ layer, index }: { layer: LayerConfig; index: number; }) => {
    return (
        <div data-layer-id={index} className="min-h-screen flex flex-col justify-center py-20 relative">

            {/* Mobile View */}
            <div className="lg:hidden mb-10">
                <span className={cn("inline-block px-3 py-1 rounded-full text-xs font-bold uppercase mb-4", THEMES[layer.theme].badgeBg, THEMES[layer.theme].badgeText)}>
                    {layer.badge}
                </span>
                <h2 className={cn("text-4xl font-bold mb-4", THEMES[layer.theme].title)}>{layer.title}</h2>
                <div className="h-64 relative bg-slate-100 rounded-xl overflow-hidden mb-6">
                    {/* Simplified mobile particles? Or just use first module's symbol */}
                    <MorphingParticles
                        icon={MODULE_CONFIG[layer.modules[0].id]?.icon || Box}
                        color={THEMES[layer.theme].particleColor}
                        className="w-full h-full"
                    />
                </div>
            </div>

            {/* Desktop View */}
            <div className="hidden lg:block pl-12 lg:pl-16">
                {/* Badge Group aligned with Timeline */}
                <div className="flex items-center gap-4 mb-8 -ml-20">
                    {/* Number Badge (on the line) */}
                    <span className={cn("relative z-10 flex items-center justify-center w-10 h-10 rounded-full border-[3px] text-lg font-bold bg-white transition-all duration-500 shadow-sm",
                        THEMES[layer.theme].activeBorder.replace("border-", "border-").replace("200", "500"),
                        THEMES[layer.theme].activeTabText.replace("text-", "text-").replace("white", "slate-700")
                    )}>
                        {index + 1}
                    </span>

                    <span className={cn("px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm", THEMES[layer.theme].badgeBg, THEMES[layer.theme].badgeText)}>
                        {layer.badge}
                    </span>
                </div>

                <h2 className={cn("text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight", THEMES[layer.theme].title)}>
                    {layer.title}
                </h2>
                <p className="text-lg text-slate-500 mb-12 leading-relaxed font-light max-w-md">
                    {layer.description}
                </p>

                <div className="flex flex-col gap-4">
                    {layer.modules.map((mod) => (
                        <ModuleTrigger key={mod.id} module={mod} layerId={layer.id} theme={layer.theme} />
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- Interactivity ---

const MODULE_CHANGE_EVENT = "akashic-module-change";

const ModuleTrigger = ({ module, layerId, theme }: { module: Module, layerId: string, theme: keyof typeof THEMES }) => {
    return (
        <button
            onClick={() => {
                window.dispatchEvent(new CustomEvent(MODULE_CHANGE_EVENT, { detail: { module, theme } }));
            }}
            className={cn(
                "relative group text-left px-8 py-6 rounded-2xl border transition-all duration-300 w-full bg-white shadow-sm hover:shadow-lg hover:-translate-y-1",
                "border-slate-100 hover:border-slate-200"
            )}
        >
            <div className="flex items-start justify-between">
                <div>
                    <h4 className="font-bold text-xl text-slate-800 group-hover:text-slate-900 transition-colors mb-2">
                        {module.title.replace("Akashic ", "")}
                    </h4>
                    <p className="text-sm text-slate-400 group-hover:text-slate-500 line-clamp-2">
                        {module.description}
                    </p>
                </div>

                <div className={cn("w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 bg-slate-50 group-hover:bg-slate-100",
                    THEMES[theme].activeTabText.replace("text-", "text-").replace("white", "slate-400 group-hover:text-slate-900") // Hack for theme color
                )}>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
            </div>
        </button>
    );
}

// Rewritten Display Component to access props directly
const ActiveModuleDisplay = ({ module, theme, icon: ActiveIcon }: { module: Module, theme: any, icon: any }) => {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={module.id}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 max-w-xl pointer-events-auto"
            >
                <div className={cn("w-24 h-24 rounded-3xl flex items-center justify-center mb-10 bg-white shadow-2xl border-[3px]", theme.activeBorder.replace("200", "100"))}>
                    <ActiveIcon size={48} className={cn(theme.iconMain)} />
                </div>

                <h3 className="text-6xl font-bold text-slate-900 mb-8 tracking-tighter">
                    {module.title}
                </h3>

                <p className="text-2xl text-slate-500 leading-relaxed mb-12 font-medium">
                    {module.description}
                </p>

                <div className="grid grid-cols-2 gap-5">
                    {module.specs.map((spec, i) => (
                        <div key={i} className="flex items-center gap-4 bg-white/80 backdrop-blur-md px-5 py-4 rounded-xl border border-slate-200/60 shadow-sm">
                            <div className={cn("w-2.5 h-2.5 rounded-full shrink-0", theme.specDot)} />
                            <span className="text-sm font-bold text-slate-700">{spec}</span>
                        </div>
                    ))}
                </div>
            </motion.div>
        </AnimatePresence>
    )
}
