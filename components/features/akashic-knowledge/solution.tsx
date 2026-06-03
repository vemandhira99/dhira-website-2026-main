"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Brain, User, Activity } from 'lucide-react';

const NODES = [
    { id: 'root', x: 50, y: 50, label: 'Riya', active: true, main: true },
    { id: 'n1', x: 30, y: 30, label: 'Math', active: false, parent: 'root' },
    { id: 'n2', x: 70, y: 30, label: 'Science', active: false, parent: 'root' },
    { id: 'n3', x: 50, y: 70, label: 'History', active: false, parent: 'root' },
    { id: 'n1_1', x: 20, y: 15, label: 'Algebra', active: false, parent: 'n1' },
    { id: 'n1_2', x: 40, y: 15, label: 'Geometry', active: false, parent: 'n1' },
    { id: 'n2_1', x: 80, y: 15, label: 'Physics', active: false, parent: 'n2' },
];

function KnowledgeTree() {
    const [activeNodes, setActiveNodes] = useState(['root']);

    useEffect(() => {
        // Simulate learning progress unlocking nodes
        const interval = setInterval(() => {
            setActiveNodes((prev) => {
                if (prev.length >= NODES.length) return ['root']; // Reset loop
                const nextNode = NODES.find(n => !prev.includes(n.id) && prev.includes(n.parent!));
                if (nextNode) return [...prev, nextNode.id];
                return prev;
            });
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-[400px] md:h-[500px] bg-white rounded-xl overflow-hidden border border-slate-200 shadow-xl shadow-slate-200/50">
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />

            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {NODES.filter(n => n.parent).map((node) => {
                    const parent = NODES.find(p => p.id === node.parent);
                    if (!parent) return null;
                    const isActive = activeNodes.includes(node.id);
                    return (
                        <motion.line
                            key={`link-${node.id}`}
                            x1={`${parent.x}%`}
                            y1={`${parent.y}%`}
                            x2={`${node.x}%`}
                            y2={`${node.y}%`}
                            stroke={isActive ? "#22c55e" : "#cbd5e1"} // Green or Slate-300
                            strokeWidth={isActive ? "3" : "2"}
                            strokeDasharray={isActive ? "0" : "4 4"}
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: isActive ? 1 : 1 }}
                            transition={{ duration: 1 }}
                        />
                    );
                })}
            </svg>

            {NODES.map((node) => {
                const isActive = activeNodes.includes(node.id);
                return (
                    <motion.div
                        key={node.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                            scale: isActive ? 1 : 0.8,
                            opacity: isActive || node.main ? 1 : 0.6,
                        }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className={`absolute w-12 h-12 md:w-16 md:h-16 -ml-6 -mt-6 md:-ml-8 md:-mt-8 rounded-full flex flex-col items-center justify-center text-[10px] md:text-xs font-bold z-10 transition-colors duration-500
              ${node.main
                                ? 'bg-amber-500 text-white border-4 border-amber-100 shadow-[0_10px_20px_-5px_rgba(245,158,11,0.4)]'
                                : isActive
                                    ? 'bg-green-50 text-green-700 border-2 border-green-500 shadow-[0_5px_15px_-5px_rgba(34,197,94,0.3)]'
                                    : 'bg-white text-slate-400 border border-slate-200'
                            }`}
                        style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    >
                        {node.main ? <User className="w-6 h-6" /> : node.label.substring(0, 3)}
                        {!node.main && activeNodes.includes(node.id) && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -top-1 -right-1 bg-green-500 rounded-full p-0.5 border-2 border-white"
                            >
                                <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                            </motion.div>
                        )}
                    </motion.div>
                );
            })}

            <div className="absolute bottom-4 left-4 bg-white/90 p-3 rounded-lg border border-slate-200 backdrop-blur-sm shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-slate-900 font-bold font-mono">Learning Path: Adaptive</span>
                </div>
                <div className="text-xs text-slate-500">Node unlocked: {activeNodes[activeNodes.length - 1] === 'root' ? 'Initializing...' : NODES.find(n => n.id === activeNodes[activeNodes.length - 1])?.label}</div>
            </div>
        </div>
    );
}

export function Solution() {
    return (
        <section className="py-24 bg-[#FDFDFD] text-slate-900 relative border-t border-slate-100">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row-reverse items-center gap-16">

                    {/* Visual: The Knowledge Tree */}
                    <div className="w-full lg:w-1/2">
                        <KnowledgeTree />
                    </div>

                    {/* Content */}
                    <div className="w-full lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-green-50 text-green-600 text-sm font-bold border border-green-200 shadow-sm">
                                <Brain className="w-4 h-4" />
                                <span>THE ADAPTIVE GRID</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">
                                One Platform. <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-700">
                                    275 Million Curriculums.
                                </span>
                            </h2>
                            <p className="text-lg text-slate-500 mb-10 leading-relaxed">
                                "We don't just digitize textbooks. We built a hyper-personalized Knowledge Grid that learns from the student."
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 text-amber-600">
                                        <Zap className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-900">Universal Access</h4>
                                        <p className="text-sm text-slate-500">Content accessible on any device, anywhere, instantly.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 text-blue-600">
                                        <Activity className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-900">Personalized Pace</h4>
                                        <p className="text-sm text-slate-500">AI adapts the difficulty and speed to match each student's learning curve.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
