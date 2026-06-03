"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Sphere, Line, Instances, Instance, Environment } from "@react-three/drei";
import * as THREE from "three";
import { cn } from "@/lib/utils";

// --- VISUALIZATION: EDUCATION (THE TOWER) ---

function CredentialTower() {
    const meshRef = useRef<THREE.InstancedMesh>(null!);
    const count = 1500; // Number of "files"

    // Generate layout: A cylindrical tower / helix
    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const t = i / count;
            const theta = t * Math.PI * 40; // many rotations
            const radius = 3 + Math.random() * 1.5; // Thickness of the wall
            const y = (t * 40) - 20; // Height spread

            const x = Math.cos(theta) * radius;
            const z = Math.sin(theta) * radius;

            temp.push({ position: [x, y, z], rotation: [0, -theta, 0], scale: Math.random() });
        }
        return temp;
    }, []);

    useFrame((state) => {
        if (!meshRef.current) return;
        // Rotate the entire tower slowly
        meshRef.current.rotation.y += 0.001;
        // Drift up slightly?
        meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.5;
    });

    return (
        <group>
            <Instances range={count}>
                {/* A "Card" or "File" shape */}
                <boxGeometry args={[0.4, 0.05, 0.6]} />
                <meshStandardMaterial
                    color="#fbbf24" // Amber
                    emissive="#d97706"
                    emissiveIntensity={0.5}
                    roughness={0.2}
                    metalness={0.8}
                />

                {particles.map((data, i) => (
                    <Instance
                        key={i}
                        position={data.position as [number, number, number]}
                        rotation={data.rotation as [number, number, number]}
                    />
                ))}
            </Instances>
            {/* Core Light */}
            <pointLight position={[0, 0, 0]} color="#f59e0b" intensity={5} distance={10} />
            {/* Top/Bottom Fade Hints */}
            <ambientLight intensity={0.2} />
        </group>
    );
}

// --- VISUALIZATION: MIGRATION (THE SIGNAL GLOBE) ---

function SignalGlobe() {
    const groupRef = useRef<THREE.Group>(null!);

    useFrame(() => {
        if (groupRef.current) groupRef.current.rotation.y += 0.001;
    });

    // Create World Dots
    // We can use a sphere of points
    const dotCount = 3000;

    // Create Arcs (Signals)
    const arcs = useMemo(() => {
        const lines = [];
        // Approximate India Position on Unit Sphere (Lat ~20, Lon ~77)
        // Convert Lat/Lon to Vector3
        // phi = 90 - lat, theta = lon + 180 (three.js convention varies)
        // Let's just pick a point and call it India. 
        const origin = new THREE.Vector3(0.8, 0.3, 0.5).normalize().multiplyScalar(4);

        for (let i = 0; i < 12; i++) {
            // Target: Europe/Middle East area roughly
            // Just random points in a "Cone" direction from origin
            const dest = new THREE.Vector3(
                origin.x - Math.random() * 2,
                origin.y + Math.random() * 1,
                origin.z + (Math.random() - 0.5) * 2
            ).normalize().multiplyScalar(4);

            // Lift the curve
            const mid = new THREE.Vector3().addVectors(origin, dest).multiplyScalar(0.5).normalize().multiplyScalar(5.5); // Arc height

            const curve = new THREE.CatmullRomCurve3([origin, mid, dest]);
            lines.push(curve.getPoints(40));
        }
        return lines;
    }, []);

    return (
        <group ref={groupRef}>
            {/* The Dot Globe */}
            <Points>
                <sphereGeometry args={[4, 64, 64]} />
                <PointMaterial
                    transparent
                    color="#22d3ee" // Cyan
                    size={0.04}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.4}
                />
            </Points>

            {/* Core Glow */}
            <mesh>
                <sphereGeometry args={[3.8, 32, 32]} />
                <meshBasicMaterial color="#ffffff" />
            </mesh>

            {/* Atmosphere Glow */}
            <mesh scale={[1.1, 1.1, 1.1]}>
                <sphereGeometry args={[4, 32, 32]} />
                <meshBasicMaterial color="#0ea5e9" transparent opacity={0.05} side={THREE.BackSide} />
            </mesh>

            {/* Flight Arcs */}
            {arcs.map((points, i) => (
                <Line
                    key={i}
                    points={points}
                    color="#3b82f6"
                    lineWidth={1.5}
                    transparent
                    opacity={0.6}
                    dashed={false} // Maybe dash it?
                />
            ))}
            {/* Signals (Moving Packets could be here, but let's keep it clean) */}
        </group>
    );
}

// --- HUD Components ---

function StatBlock({ label, value, subtext }: { label: string, value: string, subtext?: string }) {
    return (
        <div className="flex flex-col mb-6">
            <span className="text-[10px] md:text-xs font-mono text-slate-500 tracking-widest uppercase mb-1">{label}</span>
            <span className="text-2xl md:text-3xl font-bold font-mono text-slate-900 tracking-tighter">{value}</span>
            {subtext && <span className="text-[10px] text-slate-400 mt-1 max-w-[200px]">{subtext}</span>}
        </div>
    );
}

export default function AkashicScale() {
    const [hoveredSection, setHoveredSection] = useState<'left' | 'right' | null>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const leftWidth = isMobile ? '100%' : hoveredSection === 'left' ? '60%' : hoveredSection === 'right' ? '40%' : '50%';
    const rightWidth = isMobile ? '100%' : hoveredSection === 'right' ? '60%' : hoveredSection === 'left' ? '40%' : '50%';

    return (
        <section className="relative w-full h-[150vh] md:h-screen bg-slate-50 flex flex-col md:flex-row overflow-hidden font-sans">

            {/* SHARED HEADER (Absolute Top) */}
            <div className="absolute top-8 left-0 right-0 z-30 flex justify-center pointer-events-none">
                <div className="bg-white/80 backdrop-blur-md border border-slate-200 px-6 py-2 rounded-full flex items-center gap-4 shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-mono tracking-[0.2em] text-slate-600">DPI SCALE ENGINE</span>
                </div>
            </div>

            {/* --- LEFT: EDUCATION --- */}
            <motion.div
                className="relative h-1/2 md:h-full border-b md:border-b-0 md:border-r border-slate-200 overflow-hidden group"
                animate={{ width: leftWidth }}
                transition={{ type: "spring", stiffness: 200, damping: 30 }}
                onMouseEnter={() => setHoveredSection('left')}
                onMouseLeave={() => setHoveredSection(null)}
            >
                {/* Background Gradeint */}
                <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 via-transparent to-transparent pointer-events-none" />

                {/* 3D Scene */}
                <div className="absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity duration-700">
                    <Canvas
                        camera={{ position: [0, 0, 15], fov: 35 }}
                        dpr={[1, 2]}
                        gl={{ powerPreference: "high-performance" }}
                    >
                        <CredentialTower />
                        {/* Fog for depth */}
                        <fog attach="fog" args={['#f8fafc', 5, 25]} />
                    </Canvas>
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-12 left-8 z-10 pointer-events-none">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2 tracking-tight">EDUCATION</h2>
                        <h3 className="text-amber-500 font-mono text-sm tracking-widest mb-8">NATIONAL KNOWLEDGE NETWORK</h3>

                        <div className="flex gap-12">
                            <StatBlock
                                label="VERIFIABLE RECORDS"
                                value="275M+"
                                subtext="Immutable academic history for every student."
                            />
                            <StatBlock
                                label="INSTITUTIONS"
                                value="15,000+"
                                subtext="Connected instantly via standard protocols."
                            />
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* --- RIGHT: MIGRATION --- */}
            <motion.div
                className="relative h-1/2 md:h-full overflow-hidden group"
                animate={{ width: rightWidth }}
                transition={{ type: "spring", stiffness: 200, damping: 30 }}
                onMouseEnter={() => setHoveredSection('right')}
                onMouseLeave={() => setHoveredSection(null)}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent pointer-events-none" />

                {/* 3D Scene */}
                <div className="absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity duration-700">
                    <Canvas
                        camera={{ position: [0, 0, 14], fov: 35 }}
                        dpr={[1, 2]}
                        gl={{ powerPreference: "high-performance" }}
                    >
                        <SignalGlobe />
                        <ambientLight intensity={0.5} />
                    </Canvas>
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-12 right-8 z-10 text-right pointer-events-none">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col items-end"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2 tracking-tight">MIGRATION</h2>
                        <h3 className="text-cyan-500 font-mono text-sm tracking-widest mb-8">GLOBAL MOBILITY PLATFORM</h3>

                        <div className="flex gap-12 justify-end">
                            <StatBlock
                                label="ACTIVE WORKERS"
                                value="15M+"
                                subtext="Real-time protection across 18 jurisdictions."
                            />
                            <StatBlock
                                label="INTEGRITY"
                                value="100%"
                                subtext="Zero-trust verification for cross-border movement."
                            />
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* CENTER DIVIDER */}
            <div
                className={cn(
                    "hidden md:block absolute top-0 bottom-0 w-[1px] bg-slate-200 z-20 pointer-events-none transition-all duration-500",
                    hoveredSection ? "opacity-0" : "opacity-100"
                )}
                style={{ left: '50%' }}
            >
                <div className="absolute top-0 w-full h-32 bg-gradient-to-b from-white/20 to-transparent" />
                <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-white/20 to-transparent" />
            </div>

        </section>
    );
}
