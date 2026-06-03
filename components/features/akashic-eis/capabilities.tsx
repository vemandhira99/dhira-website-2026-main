"use client";

import { motion } from "framer-motion";
import { TrendingUp, Bell, MousePointerClick, ArrowRight } from "lucide-react";

export function Capabilities() {
    return (
        <section className="py-32 bg-[#FDFDFD] text-slate-900 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 space-y-32">

                {/* Block 1: Automated Foresight */}
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1 space-y-6">
                        <div className="flex items-center gap-3 text-blue-600 font-mono text-xs tracking-widest uppercase bg-blue-50 w-fit px-3 py-1 rounded-full border border-blue-100">
                            <TrendingUp size={16} />
                            <span>Automated Foresight</span>
                        </div>
                        <h3 className="text-4xl md:text-5xl font-bold leading-tight text-slate-900">
                            Don't Just Report. <br /><span className="text-slate-400">Predict.</span>
                        </h3>
                        <p className="text-slate-500 text-lg leading-relaxed max-w-md">
                            Stop driving while looking in the rearview mirror. Our probabilistic models generate rolling forecasts with 94% accuracy.
                        </p>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li className="flex items-center gap-2"><ArrowRight size={14} className="text-blue-500" /> Confidence Intervals</li>
                            <li className="flex items-center gap-2"><ArrowRight size={14} className="text-blue-500" /> Scenario Planning</li>
                            <li className="flex items-center gap-2"><ArrowRight size={14} className="text-blue-500" /> Continuous Learning</li>
                        </ul>
                    </div>

                    <div className="flex-1 w-full">
                        <div className="relative aspect-video bg-white rounded-xl border border-slate-200 p-6 overflow-hidden shadow-xl group ring-1 ring-slate-100">
                            <div className="absolute inset-0 bg-blue-50/20 group-hover:bg-blue-50/40 transition-colors duration-500" />
                            <div className="text-xs font-mono text-slate-500 mb-4 flex justify-between">
                                <span>REVENUE FORECAST (M)</span>
                                <span className="text-emerald-600 bg-emerald-50 px-2 rounded">CONFIDENCE: HIGH</span>
                            </div>
                            <div className="relative h-48 w-full flex items-end justify-between px-2 gap-2">
                                {/* Bars */}
                                {[30, 45, 40, 60, 55, 75].map((h, i) => (
                                    <div key={i} className="flex-1 bg-slate-200 rounded-t-sm" style={{ height: `${h}%` }} />
                                ))}
                                {/* Forecast Area */}
                                {[80, 90, 85].map((h, i) => (
                                    <div key={`f-${i}`} className="flex-1 bg-blue-100 border-t border-blue-500 dashed-border rounded-t-sm relative" style={{ height: `${h}%` }}>
                                        <div className="absolute top-0 left-0 w-full h-full bg-blue-500/10 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                                    </div>
                                ))}
                            </div>
                            {/* Confidence Band */}
                            <div className="absolute bottom-16 right-0 w-1/3 h-24 bg-blue-100/50 blur-xl rounded-full mix-blend-multiply" />
                        </div>
                    </div>
                </div>

                {/* Block 2: Anomaly Detection */}
                <div className="flex flex-col md:flex-row-reverse items-center gap-16">
                    <div className="flex-1 space-y-6">
                        <div className="flex items-center gap-3 text-red-600 font-mono text-xs tracking-widest uppercase bg-red-50 w-fit px-3 py-1 rounded-full border border-red-100">
                            <Bell size={16} />
                            <span>Anomaly Detection</span>
                        </div>
                        <h3 className="text-4xl md:text-5xl font-bold leading-tight text-slate-900">
                            Management by <br /><span className="text-slate-400">Exception.</span>
                        </h3>
                        <p className="text-slate-500 text-lg leading-relaxed max-w-md">
                            Cut through the noise. Get alerted only when metrics deviate from the norm, so you can focus on firefighting what actually burns.
                        </p>
                    </div>

                    <div className="flex-1 w-full flex justify-center">
                        <div className="relative w-80">
                            {/* Background App UI */}
                            <div className="bg-white border border-slate-200 rounded-2xl p-6 h-96 opacity-50 blur-[2px] transform scale-95 origin-bottom shadow-md">
                                <div className="h-4 bg-slate-100 rounded w-1/3 mb-6" />
                                <div className="space-y-4">
                                    <div className="h-20 bg-slate-50 rounded-lg" />
                                    <div className="h-20 bg-slate-50 rounded-lg" />
                                    <div className="h-20 bg-slate-50 rounded-lg" />
                                </div>
                            </div>

                            {/* Pop-up Alert - iOS Style */}
                            <motion.div
                                initial={{ y: 50, opacity: 0, scale: 0.9 }}
                                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2, type: "spring" }}
                                className="absolute top-1/4 -right-4 bg-white/90 backdrop-blur-xl border border-slate-200 rounded-2xl p-4 shadow-2xl w-72"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-red-100 rounded-lg text-red-600">
                                        <AlertTriangleIcon />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-sm">Margin Risk Detected</h4>
                                        <p className="text-xs text-slate-500 mt-1">APAC Region margin dropped by 2.4% below threshold.</p>
                                        <div className="mt-3 flex gap-2">
                                            <button className="text-[10px] bg-red-600 hover:bg-red-500 text-white px-3 py-1.5 rounded-full font-medium transition-colors shadow-sm">Investigate</button>
                                            <button className="text-[10px] text-slate-500 hover:bg-slate-100 px-3 py-1.5 rounded-full transition-colors">Ignore</button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Block 3: Zero-Code Correlation */}
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1 space-y-6">
                        <div className="flex items-center gap-3 text-purple-600 font-mono text-xs tracking-widest uppercase bg-purple-50 w-fit px-3 py-1 rounded-full border border-purple-100">
                            <MousePointerClick size={16} />
                            <span>Zero-Code Correlation</span>
                        </div>
                        <h3 className="text-4xl md:text-5xl font-bold leading-tight text-slate-900">
                            Connect Cause <br /><span className="text-slate-400">& Effect.</span>
                        </h3>
                        <p className="text-slate-500 text-lg leading-relaxed max-w-md">
                            Drag, drop, and discover hidden relationships. See how employee churn impacts revenue without writing a single line of SQL.
                        </p>
                    </div>

                    <div className="flex-1 w-full">
                        <div className="bg-white border border-slate-200 rounded-xl p-8 relative overflow-hidden group hover:border-purple-200 transition-colors shadow-lg">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-blue-500" />

                            <div className="grid grid-cols-2 gap-8 h-64 relative">
                                {/* Drop Zone 1 */}
                                <div className="border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center relative bg-slate-50/50">
                                    <div className="text-center">
                                        <div className="p-3 bg-white border border-slate-200 rounded-lg mb-2 inline-block shadow-sm text-slate-700 font-medium">Employee Churn</div>
                                    </div>
                                </div>

                                {/* Connection Line */}
                                <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-20 overflow-visible pointer-events-none z-10">
                                    <path d="M 100 40 L 400 40" stroke="#A855F7" strokeWidth="2" strokeDasharray="6 6" fill="none" className="opacity-50" />
                                    <circle cx="250" cy="40" r="16" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2" />
                                    <text x="250" y="44" textAnchor="middle" fill="#A855F7" fontSize="10" fontWeight="bold">VS</text>
                                </svg>

                                {/* Drop Zone 2 */}
                                <div className="border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center relative bg-slate-50/50">
                                    <div className="text-center">
                                        <div className="p-3 bg-white border border-slate-200 rounded-lg mb-2 inline-block shadow-sm text-slate-700 font-medium">Revenue Dip</div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 flex items-center justify-between text-xs font-mono text-purple-600 bg-purple-50 p-2 rounded">
                                <span>CORRELATION SCORE: 0.89</span>
                                <div className="h-1.5 w-24 bg-slate-200 rounded-full overflow-hidden">
                                    <div className="h-full bg-purple-500 w-[89%]" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

function AlertTriangleIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>
    )
}
