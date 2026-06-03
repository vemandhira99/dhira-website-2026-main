"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ArrowRight, Activity } from 'lucide-react';
import Link from 'next/link';

// --- Helper Functions ---

function generateSphere(count: number, radius: number) {
    const points = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const u = Math.random();
        const v = Math.random();
        const theta = 2 * Math.PI * u;
        const phi = Math.acos(2 * v - 1);
        const r = Math.cbrt(Math.random()) * radius; // Cubic root for uniform distribution in sphere

        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.sin(phi) * Math.sin(theta);
        const z = r * Math.cos(phi);

        points[i * 3] = x;
        points[i * 3 + 1] = y;
        points[i * 3 + 2] = z;
    }
    return points;
}

// --- 3D Components ---

function NeuralMap(props: any) {
    const ref = useRef<any>();
    // Generate particles in a sphere/cloud to simulate the "Nation" or "Brain"
    const sphere = useMemo(() => {
        return generateSphere(5000, 1.5);
    }, []);

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#94a3b8" // Slate-400 (Light Mode Structure)
                    size={0.005}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.6}
                />
            </Points>
        </group>
    );
}

function Synapses() {
    const ref = useRef<any>();
    // Brighter, faster moving "synapses"
    const lines = useMemo(() => {
        return generateSphere(500, 1.4);
    }, []);

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.y += delta / 5;
            // distinct rotation to create "active" feel
            ref.current.rotation.z += delta / 10;
        }
    });

    return (
        <group>
            <Points ref={ref} positions={lines} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#f59e0b" // Amber-500 (Energetic signals)
                    size={0.015}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={1}
                />
            </Points>
        </group>
    )
}


// --- Main Component ---

export function Hero() {
    return (
        <section className="relative w-full h-screen bg-[#FDFDFD] overflow-hidden flex items-center justify-center">
            {/* Grid Texture */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

            {/* 3D Background */}
            <div className="absolute inset-0 z-0 opacity-80">
                <Canvas camera={{ position: [0, 0, 3] }} dpr={[1, 2]}>
                    <ambientLight intensity={0.8} />
                    <NeuralMap />
                    <Synapses />
                    {/* <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} /> */}
                </Canvas>
            </div>

            {/* Overlay Gradient for Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#FDFDFD] via-[#FDFDFD]/60 to-transparent z-0 pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-600 text-xs font-bold tracking-wider mb-8 shadow-sm backdrop-blur-md"
                >
                    <Activity className="w-4 h-4" />
                    <span>THE NATIONAL KNOWLEDGE GRID</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-6xl md:text-8xl font-bold text-slate-900 tracking-tighter mb-6 leading-[1.1]"
                >
                    Intelligence at <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
                        Civilization Scale.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed font-medium"
                >
                    "Education is the operating system of a nation. We power the learning journey for
                    <span className="text-slate-900 font-bold"> 275 Million unique users</span>—adapting content,
                    language, and pace for every single student, simultaneously."
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link
                        href="#"
                        className="group relative px-8 py-4 bg-amber-500 text-white font-bold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_10px_40px_-10px_rgba(245,158,11,0.5)]"
                    >
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        <span className="relative flex items-center gap-2">
                            Explore the Grid <ArrowRight className="w-5 h-5" />
                        </span>
                    </Link>

                    <Link
                        href="#"
                        className="group px-8 py-4 bg-white border border-slate-200 text-slate-600 font-semibold rounded-full hover:bg-slate-50 transition-all hover:border-slate-300 shadow-sm"
                    >
                        See the Impact
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
