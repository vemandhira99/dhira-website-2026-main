"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, BookOpen, BrainCircuit, Users } from 'lucide-react';

const STUDENTS_COUNT = 100;

function StudentGrid() {
    const [students, setStudents] = useState(
        Array.from({ length: STUDENTS_COUNT }, (_, i) => ({
            id: i,
            status: 'active', // active, at-risk, dropout
        }))
    );

    useEffect(() => {
        const interval = setInterval(() => {
            setStudents((prev) => {
                const newStudents = [...prev];
                // Randomly pick a student to become at-risk or dropout
                const index = Math.floor(Math.random() * STUDENTS_COUNT);
                const student = newStudents[index];

                if (student.status === 'active') {
                    if (Math.random() > 0.7) {
                        newStudents[index] = { ...student, status: 'at-risk' };
                    }
                } else if (student.status === 'at-risk') {
                    if (Math.random() > 0.5) {
                        newStudents[index] = { ...student, status: 'dropout' };
                    } else {
                        // Sometimes they recover (not in this crisis story though, maybe?) 
                        // Let's keep it grim for "The Crisis"
                    }
                }
                return newStudents;
            });
        }, 500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="grid grid-cols-10 gap-2 md:gap-3 w-full max-w-md mx-auto p-4 bg-slate-900 rounded-xl border border-slate-800 shadow-2xl">
            {students.map((student) => (
                <motion.div
                    key={student.id}
                    layout
                    initial={{ scale: 0 }}
                    animate={{
                        scale: student.status === 'dropout' ? 0.5 : 1,
                        opacity: student.status === 'dropout' ? 0.2 : 1,
                        backgroundColor:
                            student.status === 'active'
                                ? '#22c55e' // Green-500
                                : student.status === 'at-risk'
                                    ? '#ef4444' // Red-500
                                    : '#334155', // Slate-700 (faded)
                    }}
                    transition={{ duration: 0.5 }}
                    className="w-2 h-2 md:w-3 md:h-3 rounded-full"
                />
            ))}
            <div className="absolute top-4 right-4 bg-slate-950/80 px-3 py-1 rounded text-xs font-mono text-slate-400 border border-slate-800">
                Simulating Class #1042
            </div>
        </div>
    );
}

const CHALLENGES = [
    {
        title: "The Static Curriculum",
        desc: "Textbooks expire the moment they are printed. Knowledge is evolving faster than the syllabus.",
        icon: <BookOpen className="w-6 h-6" />,
        stat: "96% Outdated"
    },
    {
        title: "The 'One-Size' Fallacy",
        desc: "Teaching 275 million diverse minds with a single method ensures 50% will always be left behind.",
        icon: <Users className="w-6 h-6" />,
        stat: "50% Failure Rate"
    },
    {
        title: "Cognitive Overload",
        desc: "Students are drowning in data but starving for wisdom. Rote memorization is not intelligence.",
        icon: <BrainCircuit className="w-6 h-6" />,
        stat: "Zero Retention"
    }
];

export function Crisis() {
    return (
        <section className="py-24 bg-[#F9FAFB] relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-50" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="mb-16 max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 text-sm font-bold mb-6"
                    >
                        <AlertTriangle className="w-4 h-4" />
                        <span>THE SYSTEMIC FRACTURE</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight"
                    >
                        We are attempting to run a <br />
                        <span className="text-slate-400">21st-century civilization</span> on <br />
                        <span className="text-red-600">19th-century software.</span>
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {CHALLENGES.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 * i }}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-[0_20px_40px_-10px_rgba(245,158,11,0.15)] hover:border-amber-200 transition-all duration-300 group"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-amber-50 group-hover:text-amber-600 transition-colors">
                                    {item.icon}
                                </div>
                                <div className="px-2 py-1 rounded bg-slate-100 text-slate-500 text-xs font-mono group-hover:bg-red-50 group-hover:text-red-600 transition-colors">
                                    {item.stat}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                            <p className="text-slate-500 leading-relaxed text-sm">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section >
    );
}
