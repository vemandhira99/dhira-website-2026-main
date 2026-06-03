"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Languages, Bot, FileInput, Play, Mic } from 'lucide-react';

const TRANSLATIONS = [
    { lang: 'English', text: "The velocity of an object is the rate of change of its position with respect to a frame of reference." },
    { lang: 'Hindi', text: "किसी वस्तु का वेग एक संदर्भ के ढांचे के संबंध में उसकी स्थिति के परिवर्तन की दर है।" },
    { lang: 'Tamil', text: "ஒரு பொருளின் திசைவேகம் என்பது ஒரு குறிப்பு சட்டத்தைப் பொறுத்து அதன் நிலையின் மாற்ற விகிதமாகும்." },
    { lang: 'Telugu', text: "ఒక వస్తువు యొక్క వేగం అనేది ఒక రిఫరెన్స్ ఫ్రేమ్‌కు సంబంధించి దాని స్థానంలో మార్పు రేటు." },
];

function BabelPlayer() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % TRANSLATIONS.length);
        }, 3000); // Switch every 3 seconds
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full aspect-video bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] group">
            {/* Simulated Video Content */}
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/50">
                <div className="w-16 h-16 rounded-full bg-slate-800/80 backdrop-blur-sm flex items-center justify-center border border-slate-600 group-hover:scale-110 transition-transform cursor-pointer">
                    <Play className="w-6 h-6 text-white ml-1" />
                </div>
                {/* Abstract animated shapes background */}
                <div className="absolute inset-0 -z-10 opacity-30">
                    <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/30 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-purple-500/30 rounded-full blur-3xl animate-pulse delay-1000" />
                </div>
            </div>

            {/* Subtitles Overlay */}
            <div className="absolute bottom-8 left-0 w-full px-8 text-center pointer-events-none">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                        transition={{ duration: 0.5 }}
                        className="inline-block bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg text-lg md:text-xl font-medium text-white shadow-lg"
                    >
                        {TRANSLATIONS[index].text}
                    </motion.div>
                </AnimatePresence>
                <div className="flex justify-center gap-2 mt-4">
                    {TRANSLATIONS.map((t, i) => (
                        <div
                            key={i}
                            className={`text-xs px-2 py-0.5 rounded-full transition-colors ${i === index ? 'bg-amber-500 text-slate-900 font-bold' : 'bg-slate-800 text-slate-500'}`}
                        >
                            {t.lang}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

const FEATURES = [
    {
        icon: <Languages className="w-6 h-6 text-amber-500" />,
        title: "The Babel Engine",
        desc: "Real-time AI translation converting STEM content into 36 regional languages instantly.",
    },
    {
        icon: <Bot className="w-6 h-6 text-cyan-500" />,
        title: "The AI Teaching Assistant",
        desc: "Automating 40% of administrative burden—grading, attendance, and lesson planning.",
    },
    {
        icon: <FileInput className="w-6 h-6 text-purple-500" />,
        title: "Universal Ingestion",
        desc: "Ingest any format (PDF, Video, PPT) and auto-tag it into an adaptive micro-lesson.",
    }
];

export function Capabilities() {
    return (
        <section className="py-24 bg-slate-950 text-white relative">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Nation Builder.</h2>
                    <p className="text-slate-400">Scale requires automation. We built the infrastructure to teach a billion.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Visual: Babel Morph */}
                    <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-purple-600 rounded-2xl blur opacity-20" />
                        <BabelPlayer />
                    </div>

                    {/* Features List */}
                    <div className="space-y-6">
                        {FEATURES.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-6 rounded-xl bg-slate-900/50 border border-slate-800 hover:bg-slate-900 transition-all group"
                            >
                                <div className="flex gap-4">
                                    <div className="mt-1 p-2 rounded-lg bg-slate-950 border border-slate-800 group-hover:scale-110 transition-transform h-fit">
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                                        <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
