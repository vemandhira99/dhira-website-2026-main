"use client";

import { motion } from "framer-motion";
import { CONTENT } from "@/lib/content";

const Gauge = ({ label, value, color }: { label: string; value: number; color: string }) => {
    // value 0-100
    const circumference = 2 * Math.PI * 40; // r=40
    const offset = circumference - (value / 100) * circumference;

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="relative w-32 h-32 flex items-center justify-center">
                {/* Background Circle */}
                <svg className="w-full h-full -rotate-90">
                    <circle
                        cx="64" cy="64" r="40"
                        fill="transparent"
                        stroke="#e2e8f0"
                        strokeWidth="8"
                    />
                    <motion.circle
                        cx="64" cy="64" r="40"
                        fill="transparent"
                        stroke={color}
                        strokeWidth="8"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{ strokeDashoffset: offset }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-slate-800">{value}%</span>
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest">Score</span>
                </div>
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{label}</span>
        </div>
    );
};

export function GovernanceFramework() {
    const content = CONTENT.strategize.governanceFramework as any;
    const { step, title, subtitle, strategicImperative, engineeringLogic, businessOutcome } = content;

    return (
        <section
            id="fold-4"
            className="relative min-h-screen bg-[#FDFDFD] py-32 flex items-center justify-center overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                {/* Visual: Executive Command Center (Light Mode) - LEFT SIDE */}
                <div className="relative h-[500px] w-full bg-white border border-slate-200 rounded-3xl p-8 flex flex-col justify-between overflow-hidden shadow-2xl shadow-slate-200/50 order-2 lg:order-1">

                    {/* Header */}
                    <div className="flex justify-between items-center border-b border-slate-100 pb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 bg-[#22c55e] rounded-full animate-pulse shadow-sm" />
                            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Live Governance Monitor</span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">ID: 9942-XA</div>
                    </div>

                    {/* Gauges */}
                    <div className="flex-1 flex items-center justify-around py-8">
                        <Gauge label="Ethics" value={98} color="#22c55e" />
                        <Gauge label="Compliance" value={100} color="#22c55e" />
                        <Gauge label="Bias Check" value={96} color="#22c55e" />
                    </div>

                    {/* Log Stream */}
                    <div className="h-40 bg-slate-50 rounded-xl p-5 font-mono text-[10px] text-slate-600 overflow-hidden relative border border-slate-100">
                        <div className="absolute top-0 left-0 w-full h-6 bg-gradient-to-b from-slate-50 to-transparent z-10" />
                        <div className="space-y-3 opacity-80">
                            <div className="flex gap-2"><span className="text-[#22c55e]">[AUDIT_LOG]</span> Decision Tree #4221 validated against GDPR Art. 22.</div>
                            <div className="flex gap-2"><span className="text-amber-500">[BIAS_GUARD]</span> Loan_Approval_Model_v3 - Drift detected (0.002%). Auto-corrected.</div>
                            <div className="flex gap-2"><span className="text-slate-400">[ACCESS_CONTROL]</span> User_ID_992 blocked from PII_Table_Users.</div>
                            <div className="flex gap-2"><span className="text-blue-500">[EXPLAINABILITY]</span> Generated SHAP values for Transaction #99281.</div>
                        </div>
                        <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-slate-50 to-transparent z-10" />
                    </div>
                </div>

                {/* Content - RIGHT SIDE */}
                <div className="order-1 lg:order-2">
                    <div className="flex items-center gap-4 mb-8">
                        <span className="text-[#22c55e] font-bold text-xs tracking-widest uppercase bg-[#22c55e]/10 px-3 py-1.5 rounded-full ring-1 ring-[#22c55e]/20">
                            {step}
                        </span>
                        <div className="h-[1px] bg-slate-200 flex-1" />
                    </div>

                    <h2 className="text-4xl md:text-5xl font-medium text-slate-900 mb-6 leading-[1.1] tracking-tight">
                        {title}
                    </h2>

                    <p className="text-lg md:text-xl text-slate-600 mb-12 font-normal leading-relaxed">
                        {subtitle}
                    </p>

                    <div className="grid grid-cols-1 gap-10 mb-12">
                        <div>
                            <h3 className="text-xs font-bold text-slate-900 mb-3 uppercase tracking-widest flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-slate-900 rounded-full" />
                                The Strategic Imperative
                            </h3>
                            <p className="text-slate-600 text-sm leading-7 pl-4 border-l-2 border-slate-100">
                                {strategicImperative}
                            </p>
                        </div>
                        <div>
                            <h3 className="text-xs font-bold text-slate-900 mb-3 uppercase tracking-widest flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-[#22c55e] rounded-full" />
                                The Engineering Logic
                            </h3>
                            <p className="text-slate-600 text-sm leading-7 pl-4 border-l-2 border-slate-100">
                                {engineeringLogic}
                            </p>
                        </div>
                    </div>

                    {/* Business Outcome Card */}
                    <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-xl shadow-slate-200/40 relative overflow-hidden group hover:border-[#22c55e]/30 transition-colors">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#22c55e]" />
                        <h3 className="text-[#22c55e] font-bold tracking-widest text-[10px] uppercase mb-4">
                            Business Outcome
                        </h3>
                        <p className="text-slate-800 text-lg font-medium leading-snug relative z-10">
                            {businessOutcome}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
