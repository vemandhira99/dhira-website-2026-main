"use client";

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Menu, X, ChevronDown, ArrowRight, LayoutGrid, HeartPulse, GraduationCap, Map as MapIcon, Wrench, Activity, Fingerprint, Dna, Library, Workflow, ShieldCheck, Microscope, Network, Globe2, BookOpen, Compass, Briefcase, Users } from "lucide-react";

interface NavbarProps {
    theme?: "light" | "dark";
}

export function Navbar({ theme = "light" }: NavbarProps) {
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() || 0;

        // Hide on scroll down (if moved more than 10px and is past 150px)
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }

        // Set scrolled state for background change
        setScrolled(latest > 20);
    });

    // Theme Logic
    const isLight = theme === "light";

    // Text Colors
    const textColor = isLight
        ? (scrolled ? "text-black" : "text-black")
        : (scrolled ? "text-white" : "text-white");

    const navItemColor = isLight
        ? (scrolled ? "text-slate-500 hover:text-black" : "text-slate-600 hover:text-black")
        : (scrolled ? "text-slate-400 hover:text-white" : "text-slate-300 hover:text-white");

    const glassClass = isLight
        ? "bg-white/70 border-slate-200/50 shadow-[0_2px_40px_-12px_rgba(0,0,0,0.08)]"
        : "bg-[#020617]/70 border-white/10 shadow-2xl";

    return (
        <motion.header
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`fixed top-0 left-0 w-full z-50 h-20 border-b transition-all duration-300 ${scrolled
                ? `backdrop-blur-xl shadow-sm ${glassClass}`
                : "bg-transparent border-transparent"
                }`}
            onMouseLeave={() => setHoveredMenu(null)}
        >
            <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between relative">

                {/* 1. Left: Brand */}
                <Link href="/" className="flex items-center gap-3 group z-50">
                    <BrandLogo className="w-10 h-10 drop-shadow-md group-hover:drop-shadow-xl transition-all duration-300" theme={theme} />
                    <div className="flex flex-col">
                        <span className={`text-xl font-normal tracking-tight leading-none transition-colors ${textColor}`}>
                            DHIRA
                        </span>
                        <span className={`text-[8px] font-medium tracking-wide uppercase opacity-80 mt-1 leading-none transition-colors ${textColor}`}>
                            <span className="text-blue-500 font-bold">D</span>igital{" "}
                            <span className="text-blue-500 font-bold">H</span>uman{" "}
                            <span className="text-blue-500 font-bold">I</span>nterfaces{" "}
                            <span className="opacity-50">&</span>{" "}
                            <span className="text-blue-500 font-bold">R</span>obotic{" "}
                            <span className="text-blue-500 font-bold">A</span>gents
                        </span>
                    </div>
                </Link>

                {/* 2. Center: Navigation (Absolute centered) */}
                <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-10 h-full">
                    {["Platform", "Offerings", "Delivery", "Insights", "Mission"].map((item) => (
                        <div
                            key={item}
                            className={`relative group flex items-center gap-1 text-[15px] font-normal tracking-tight transition-all h-full px-2 ${navItemColor}`}
                            onMouseEnter={() => setHoveredMenu(item)}
                        >
                            <Link
                                href={item === "Platform" ? "/platform" : item === "Delivery" ? "/delivery" : item === "Mission" ? "/mission" : "#"}
                                className="flex items-center gap-1.5 h-full"
                                onClick={() => setHoveredMenu(null)}
                            >
                                {item}
                                {(item === "Offerings" || item === "Insights" || item === "Delivery") && (
                                    <ChevronDown size={14} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                                )}
                            </Link>

                            {/* Active Indicator */}
                            {hoveredMenu === item && (
                                <motion.div
                                    layoutId="nav-indicator"
                                    className="absolute bottom-[20%] left-0 w-full h-0.5 bg-blue-600 rounded-full"
                                    initial={{ opacity: 0, scaleX: 0 }}
                                    animate={{ opacity: 1, scaleX: 1 }}
                                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                />
                            )}

                            <AnimatePresence>
                                {hoveredMenu === item && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className={`absolute top-full left-1/2 -translate-x-1/2 mt-0 bg-white rounded-3xl border border-slate-200 shadow-2xl z-50 text-slate-900 cursor-default overflow-hidden ${item === "Offerings" ? "w-[520px]" :
                                            item === "Delivery" ? "w-[460px]" :
                                                item === "Insights" ? "w-[480px]" : ""
                                            }`}
                                        onMouseEnter={() => setHoveredMenu(item)}
                                        onMouseLeave={() => setHoveredMenu(null)}
                                    >
                                        {item === "Offerings" && (
                                            <div className="flex">
                                                {/* Left Side: Strategic Capabilities */}
                                                <div className="w-[60%] p-6 text-left">
                                                    <h3 className="text-[10px] font-bold tracking-widest text-slate-400 mb-4 uppercase font-mono">
                                                        Strategic Capabilities
                                                    </h3>
                                                    <div className="space-y-1">
                                                        {[
                                                            { title: "Akashic EIS", desc: "Executive Intelligence System", icon: <Fingerprint className="text-blue-600" size={18} />, href: "/akashic-eis" },
                                                            { title: "Akashic Life", desc: "Predictive maternal health protocols.", icon: <Dna className="text-rose-500" size={18} />, href: "/akashic-life" },
                                                            { title: "Akashic Knowledge", desc: "Intelligence at civilization scale.", icon: <Network className="text-indigo-600" size={18} />, href: "/akashic-knowledge" }
                                                        ].map((sol) => (
                                                            <Link href={sol.href} key={sol.title} className="flex items-center gap-4 p-3 -mx-3 rounded-2xl hover:bg-slate-50 transition-all group/item">
                                                                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover/item:bg-white group-hover/item:shadow-sm transition-all">
                                                                    {sol.icon}
                                                                </div>
                                                                <div className="flex-1">
                                                                    <div className="font-normal tracking-tight text-[15px] text-slate-900 mb-0.5 flex items-center gap-2">
                                                                        {sol.title}
                                                                        <ArrowRight size={12} className="opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-blue-600" />
                                                                    </div>
                                                                    <div className="text-[11px] text-slate-500 font-medium leading-tight">{sol.desc}</div>
                                                                </div>
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                                {/* Right Side: Quick Links */}
                                                <div className="w-[40%] bg-slate-50/50 p-6 border-l border-slate-100 text-left">
                                                    <h3 className="text-[10px] font-bold tracking-widest text-slate-400 mb-4 uppercase font-mono">
                                                        Sectors
                                                    </h3>
                                                    <div className="space-y-2">
                                                        {["Public Sector", "Healthcare", "Education", "Enterprise"].map((sector) => (
                                                            <Link href="#" key={sector} className="block text-[13px] font-normal tracking-tight text-slate-600 hover:text-blue-600 transition-colors">
                                                                {sector}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {item === "Delivery" && (
                                            <div className="grid grid-cols-2 divide-x divide-slate-100 p-8 text-left bg-white">
                                                <div className="pr-8">
                                                    <Link href="/delivery#strategize" className="flex items-center gap-2 mb-6 text-[10px] font-bold tracking-widest text-slate-400 hover:text-blue-600 transition-colors uppercase font-mono group/hdr">
                                                        <MapIcon size={12} /> Strategize
                                                        <ArrowRight size={10} className="opacity-0 group-hover/hdr:opacity-100 -translate-x-1 group-hover/hdr:translate-x-0 transition-all" />
                                                    </Link>
                                                    <div className="space-y-1">
                                                        {[
                                                            { title: "AI Readiness Audit", desc: "Validate data for GenAI models.", href: "/delivery#ai-readiness-audit" },
                                                            { title: "Sovereign Blueprint", desc: "Architect secure data mesh.", href: "/delivery#sovereign-blueprint" },
                                                            { title: "Governance Framework", desc: "Define rules & accountability.", href: "/delivery#governance-framework" }
                                                        ].map((item) => (
                                                            <Link href={item.href} key={item.title} className="block p-3 -mx-3 rounded-2xl hover:bg-slate-50 transition-all group/item">
                                                                <div className="text-slate-900 font-normal tracking-tight text-[14px] mb-0.5 group-hover/item:text-blue-600">
                                                                    {item.title}
                                                                </div>
                                                                <div className="text-slate-500 text-[11px] font-medium leading-relaxed">{item.desc}</div>
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="pl-8">
                                                    <Link href="/delivery#engineer" className="flex items-center gap-2 mb-6 text-[10px] font-bold tracking-widest text-slate-400 hover:text-blue-600 transition-colors uppercase font-mono group/hdr">
                                                        <Wrench size={12} /> Engineer
                                                        <ArrowRight size={10} className="opacity-0 group-hover/hdr:opacity-100 -translate-x-1 group-hover/hdr:translate-x-0 transition-all" />
                                                    </Link>
                                                    <div className="space-y-1">
                                                        {[
                                                            { title: "Platform Deployment", desc: "Install the Akashic Core.", href: "/delivery#platform-deployment" },
                                                            { title: "Legacy Modernization", desc: "Migrate monoliths safely.", href: "/delivery#legacy-modernization" },
                                                            { title: "Custom Accelerators", desc: "Build tailored AI outcomes.", href: "/delivery#custom-accelerators" }
                                                        ].map((item) => (
                                                            <Link href={item.href} key={item.title} className="block p-3 -mx-3 rounded-2xl hover:bg-slate-50 transition-all group/item">
                                                                <div className="text-slate-900 font-normal tracking-tight text-[14px] mb-0.5 group-hover/item:text-blue-600">
                                                                    {item.title}
                                                                </div>
                                                                <div className="text-slate-500 text-[11px] font-medium leading-relaxed">{item.desc}</div>
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {item === "Insights" && (
                                            <div className="p-6 grid grid-cols-1 gap-1 text-left bg-white">
                                                {[
                                                    { title: "Customer Stories", desc: "Real-world impact and success stories.", icon: <Users size={16} className="text-blue-600" />, href: "/customer-stories" },
                                                    { title: "Perspectives", desc: "Executive thought leadership.", icon: <BookOpen size={16} className="text-blue-600" /> },
                                                    { title: "Documentation", desc: "Technical SDKs & API references.", icon: <Library size={16} className="text-slate-400" /> },
                                                    { title: "Guides", desc: "Implementation frameworks & paths.", icon: <Compass size={16} className="text-slate-400" /> },
                                                    { title: "Careers", desc: "Join the civilization-scale mission.", icon: <Briefcase size={16} className="text-slate-400" /> }
                                                ].map((insight) => (
                                                    <Link href={insight.href || "#"} key={insight.title} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-all group/item rounded-2xl">
                                                        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center group-hover/item:bg-white group-hover/item:shadow-sm transition-all">
                                                            {insight.icon}
                                                        </div>
                                                        <div>
                                                            <div className="font-normal tracking-tight text-[14px] text-slate-900 group-hover/item:text-blue-600 transition-colors">{insight.title}</div>
                                                            <div className="text-[11px] text-slate-500 font-medium">{insight.desc}</div>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </nav>

                {/* 3. Right: Actions */}
                <div className="flex items-center z-50">
                    <Link
                        href="#"
                        className={`hidden md:block text-[15px] font-normal tracking-tight mr-8 transition-colors ${navItemColor}`}
                    >
                        Sign in
                    </Link>
                    <Link
                        href="#"
                        className={`text-[13px] font-bold px-7 py-3 rounded-full transition-all shadow-lg hover:shadow-blue-500/25 active:scale-95 ${isLight && !scrolled
                            ? "bg-slate-900 text-white hover:bg-slate-800"
                            : "bg-blue-600 text-white hover:bg-blue-500 shadow-blue-500/20"
                            }`}
                    >
                        Book a demo
                    </Link>

                    {/* Mobile Menu Trigger */}
                    <button className={`md:hidden ml-4 ${textColor}`}>
                        <Menu size={24} />
                    </button>
                </div>
            </div>

        </motion.header>
    );
}
