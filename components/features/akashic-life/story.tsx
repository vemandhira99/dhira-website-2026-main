"use client";

import { motion } from "framer-motion";
import { Clock, CheckCircle2, AlertCircle } from "lucide-react";

export function Story() {
    const events = [
        { time: "00:00", title: "Radha's BP recorded.", desc: "Asha worker inputs vitals.", icon: <Clock size={16} /> },
        { time: "00:01", title: "AI flags Severe Preeclampsia.", desc: "Risk Score: 0.98. Immediate alert.", icon: <AlertCircle size={16} className="text-red-500" /> },
        { time: "01:50", title: "Ambulance dispatched.", desc: "108 integration triggers pickup.", icon: <CheckCircle2 size={16} className="text-green-500" /> },
    ];

    return (
        <section className="py-24 bg-slate-50">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">The "2-Minute" Story.</h2>
                    <p className="text-slate-500">From detection to dispatch in the blink of an eye.</p>
                </div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute top-0 bottom-0 left-8 md:left-1/2 w-px bg-slate-200" />

                    <div className="space-y-12">
                        {events.map((event, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className={`flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-0 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Time/Content */}
                                <div className="w-full md:w-1/2 pl-20 md:pl-0 md:px-12">
                                    <div className={`bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative ${index % 2 === 0 ? "md:text-left" : "md:text-right"
                                        }`}>
                                        <div className="text-2xl font-mono font-bold text-slate-900 mb-1">{event.time}</div>
                                        <h3 className="text-lg font-bold text-slate-800">{event.title}</h3>
                                        <p className="text-slate-500 text-sm">{event.desc}</p>
                                    </div>
                                </div>

                                {/* Icon Marker */}
                                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 bg-white border-4 border-slate-100 rounded-full p-3 z-10">
                                    {event.icon}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
