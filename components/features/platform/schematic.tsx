"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Edges, Environment } from "@react-three/drei";
import * as THREE from "three";
import { useSpring, animated, config } from "@react-spring/three";
import { useInView, motion, AnimatePresence } from "framer-motion";
import { Database, FileSpreadsheet, Globe, Server, Share2, Layers, Cpu, ShieldCheck, FileText, Cloud, Zap } from "lucide-react";

// --- Layer Data (Reversed: Bottom is 1, Top is 3) ---
const LAYERS = [
    {
        id: "core",
        label: "LAYER 01",
        title: "Akashic Core",
        subtitle: "The Hybrid Foundation",
        desc: "Virtualizes data estate. Connects raw sources without migration.",
        color: "#10b981",
        targetX: -2.2, // Position along horizontal axis
        icon: Server,
    },
    {
        id: "governance",
        label: "LAYER 02",
        title: "Akashic Governance",
        subtitle: "The Trust Fabric",
        desc: "Central nervous system. Enforces security and consistent policy.",
        color: "#8b5cf6",
        targetX: 0,
        icon: ShieldCheck,
    },
    {
        id: "intelligence",
        label: "LAYER 03",
        title: "Akashic Intelligence",
        subtitle: "The Decision Layer",
        desc: "Visual Analytics & AI. Transforms data into executive outcomes.",
        color: "#0ea5e9",
        targetX: 2.2,
        icon: Cpu,
    },
];

// --- Data Sources (Below Layer 1) ---
const DATA_SOURCES = [
    { label: "ERP/CRM & Business Systems", icon: Database, color: "text-blue-500", xOffset: -2 },
    { label: "Excel Files", icon: FileSpreadsheet, color: "text-green-600", xOffset: -1 },
    { label: "Unstructured Data Sources", icon: FileText, color: "text-slate-500", xOffset: 0 },
    { label: "Cloud Storage & API", icon: Cloud, color: "text-sky-500", xOffset: 1 },
    { label: "Real-time Streams", icon: Zap, color: "text-amber-500", xOffset: 2 },
];

// --- KPI Cards (Above Layer 3) ---
const KPIS = [
    { label: "Revenue Impact", value: "+24%", color: "text-emerald-600", border: "border-emerald-200", bg: "bg-emerald-50" },
    { label: "Query Speed", value: "12ms", color: "text-blue-600", border: "border-blue-200", bg: "bg-blue-50" },
    { label: "Data Coverage", value: "100%", color: "text-violet-600", border: "border-violet-200", bg: "bg-violet-50" },
    { label: "Cost Savings", value: "$2.4M", color: "text-amber-600", border: "border-amber-200", bg: "bg-amber-50" },
];

// --- Directed Particle Flow ---
function DirectedParticleStream({ active }: { active: boolean }) {
    const streamRef = useRef<THREE.InstancedMesh>(null);
    const count = 300; // Increased count for dense flow

    // Physics & Visual Properties
    const { positions, speeds, offsets, sources, sizes } = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const speeds = new Float32Array(count);
        const offsets = new Float32Array(count);
        const sources = new Float32Array(count); // Store which source index (0-4)
        const sizes = new Float32Array(count);

        for (let i = 0; i < count; i++) {
            speeds[i] = 0.12 + Math.random() * 0.12; // Slow elegant pulse
            offsets[i] = Math.random() * 10;
            sources[i] = i % 5; // Perfectly balanced sources (0-4)
            sizes[i] = 0.2 + Math.random() * 0.3; // Tiny electron-like size
        }
        return { positions, speeds, offsets, sources, sizes };
    }, []);

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    useFrame((state, delta) => {
        if (!streamRef.current || !active) return;
        const time = state.clock.getElapsedTime();

        for (let i = 0; i < count; i++) {
            const speed = speeds[i];
            const offset = offsets[i];
            const sourceIdx = sources[i];
            const sizeMult = sizes[i];

            // Time cycle (0 to 1) for a single particle loop
            // Cycle length = 5 seconds approx
            const t = ((time * speed + offset) % 6) / 6;

            let x, y, z;

            // Stage 1: Ingestion (Source -> Layer 1) | t: 0 -> 0.25
            if (t < 0.25) {
                const stageT = t / 0.25;
                const sourceX = -4.5; // Closer to L1 than before (-6)
                const sourceY = (sourceIdx - 2) * 0.8; // Vertical spread
                const sourceZ = 0;

                const targetX = -2.2; // Layer 1 Center
                const targetY = 0;
                const targetZ = 0;

                const invT = 1 - stageT;
                x = invT * sourceX + stageT * targetX;
                y = invT * sourceY + stageT * targetY;
                z = (Math.random() - 0.5) * 0.4 * invT;
            }
            // Stage 2: Processing (Layer 1 -> Layer 3) | t: 0.25 -> 1.0
            else {
                const subT = (t - 0.25) / 0.75;

                // Horizontal Flow
                const startX = -2.2;
                const endX = 3.5; // Flows past Layer 3 (compacted from 4.5)
                x = startX + subT * (endX - startX);

                // Tight vortex along horizontal axis
                const radius = 0.6 * (1 - subT * 0.3);
                const angle = offset + subT * 12;

                y = Math.cos(angle) * radius;
                z = Math.sin(angle) * radius;
            }

            // Positioning
            dummy.position.set(x, y, z);

            // Rotation
            dummy.rotation.set(time + i, time * 0.5, 0);

            // Scale logic: Tiny like electrons
            let scale = 0.008 + sizeMult * 0.008;
            if (t < 0.05) scale *= (t / 0.05); // Fade in spawn
            if (t > 0.95) scale *= ((1 - t) / 0.05); // Fade out top

            dummy.scale.setScalar(scale);
            dummy.updateMatrix();
            streamRef.current.setMatrixAt(i, dummy.matrix);

            // Coloring based on height/stage
            // Coloring: Pure Blue Palette (Electron Soul)
            if (y < -1) {
                color.set("#60a5fa").lerp(new THREE.Color("#3b82f6"), Math.random());
            } else if (y < 0.5) {
                color.set("#3b82f6").lerp(new THREE.Color("#1d4ed8"), (y + 1) / 1.5);
            } else {
                color.set("#93c5fd").lerp(new THREE.Color("#ffffff"), (y - 0.5) / 1.5);
            }

            streamRef.current.setColorAt(i, color);
        }

        streamRef.current.instanceMatrix.needsUpdate = true;
        if (streamRef.current.instanceColor) streamRef.current.instanceColor.needsUpdate = true;
    });

    return (
        <instancedMesh ref={streamRef} args={[undefined, undefined, count]}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial
                emissive="#3b82f6"
                emissiveIntensity={2}
                toneMapped={false}
                transparent
                opacity={0.9}
            />
        </instancedMesh>
    );
}

// --- Bold Slab Layer ---
interface SlabProps {
    color: string;
    targetX: number;
    active: boolean;
}

function Slab({ color, targetX, active }: SlabProps) {
    return (
        <group position-x={targetX} rotation-z={Math.PI / 2}>
            <RoundedBox args={[2.5, 0.2, 2.5]} radius={0.05} castShadow receiveShadow>
                <meshStandardMaterial
                    color={color}
                    roughness={0.1}
                    metalness={0.8}
                    envMapIntensity={2}
                    transparent
                    opacity={0.8}
                />
            </RoundedBox>

            {/* HD Processed Information Nodes */}
            {Array.from({ length: 9 }).map((_, i) => {
                const row = Math.floor(i / 3) - 1;
                const col = (i % 3) - 1;
                return (
                    <group key={i} position={[col * 0.7, 0.11, row * 0.7]}>
                        <mesh>
                            <boxGeometry args={[0.08, 0.01, 0.08]} />
                            <meshStandardMaterial
                                color="white"
                                emissive="white"
                                emissiveIntensity={active ? 2 : 0.5}
                            />
                        </mesh>
                    </group>
                );
            })}

            <Edges color="white" threshold={15} scale={1.01} />
        </group>
    );
}

// --- 3D Scene ---
function SchematicScene({ active }: { active: boolean }) {
    return (
        <group position={[0, 0, 0]}>
            {LAYERS.map((layer, i) => (
                <Slab
                    key={layer.id}
                    color={layer.color}
                    targetX={layer.targetX}
                    active={active}
                />
            ))}
            <DirectedParticleStream active={active} />
        </group>
    );
}

// --- 2D Components ---



function CyclingKPIs() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % KPIS.length);
        }, 3500); // 3.5s per KPI
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="h-24 w-40 flex items-center justify-center">
            <AnimatePresence mode="wait">
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -15, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: "backOut" }}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border shadow-lg backdrop-blur-md w-32 h-24 text-center ${KPIS[index].bg} ${KPIS[index].border}`}
                >
                    <span className={`text-2xl font-bold ${KPIS[index].color} mb-1`}>
                        {KPIS[index].value}
                    </span>
                    <span className="text-[10px] font-bold text-slate-600 uppercase leading-none px-1">
                        {KPIS[index].label}
                    </span>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

// --- Decorative Connectors ---
function LegendConnectors({ isInView }: { isInView: boolean }) {
    return (
        <div className="absolute inset-x-0 bottom-0 h-24 pointer-events-none overflow-visible z-10 hidden md:block">
            <svg className="w-full h-full" viewBox="0 0 1200 100" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="line-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0" />
                        <stop offset="100%" stopColor="#e2e8f0" stopOpacity="1" />
                    </linearGradient>
                </defs>
                {/* L1 Connector */}
                <motion.path
                    d="M 330 0 L 330 40 L 220 100"
                    fill="none"
                    stroke="url(#line-grad)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: isInView ? 1 : 0, opacity: isInView ? 1 : 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                />
                {/* L2 Connector */}
                <motion.path
                    d="M 600 0 L 600 100"
                    fill="none"
                    stroke="url(#line-grad)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: isInView ? 1 : 0, opacity: isInView ? 1 : 0 }}
                    transition={{ duration: 1, delay: 0.7 }}
                />
                {/* L3 Connector */}
                <motion.path
                    d="M 870 0 L 870 40 L 980 100"
                    fill="none"
                    stroke="url(#line-grad)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: isInView ? 1 : 0, opacity: isInView ? 1 : 0 }}
                    transition={{ duration: 1, delay: 0.9 }}
                />
            </svg>
        </div>
    );
}

// --- Main Layout ---
export default function AkashicSchematic() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen w-full bg-white flex flex-col py-24 overflow-hidden"
        >
            {/* Header */}
            <div className="container mx-auto px-6 mb-12 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 mb-6">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                    <span className="text-[10px] font-mono text-slate-600 tracking-widest uppercase">
                        Architecture v2.5 • Pipeline Flow
                    </span>
                </div>
                <h2 className="text-4xl lg:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">
                    The Akashic <span className="text-blue-600">Unified Architecture.</span>
                </h2>
                <p className="text-lg text-slate-500 mt-6 max-w-2xl mx-auto font-light leading-relaxed">
                    A seamless horizontal continuity from raw ingestion to executive insight.
                </p>
            </div>

            {/* Visual Workspace */}
            <div className="relative w-full h-[500px]">
                {/* 3D Canvas */}
                <Canvas
                    shadows
                    dpr={[1, 2]}
                    camera={{ position: [0, 0, 10], fov: 35 }}
                    gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
                >
                    <ambientLight intensity={0.7} />
                    <directionalLight position={[-5, 8, 5]} intensity={1.5} />
                    <SchematicScene active={isInView} />
                    <Environment preset="city" />
                </Canvas>

                {/* Overlays */}

                {/* Left: Sources (Vertical stack before L1) */}
                <div className="absolute left-10 lg:left-[22%] top-0 bottom-0 flex flex-col justify-center gap-6 z-20 pointer-events-none">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 border-l-2 border-slate-200 pl-4">
                        Data Ingestion
                    </div>
                    {DATA_SOURCES.map((source, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: isInView ? 1 : 0, x: isInView ? 0 : -20 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                            className="flex items-center gap-3"
                        >
                            <div className={`w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center ${source.color}`}>
                                <source.icon size={18} />
                            </div>
                            <span className="text-[10px] font-medium text-slate-500 bg-white/50 backdrop-blur-sm px-2 py-1 rounded">{source.label}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Right: Value Output (KPIs) */}
                <div className="absolute right-10 lg:right-[22%] top-0 bottom-0 flex flex-col justify-center items-center z-20 pointer-events-none">
                    <div className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-6 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                        Executive Value
                    </div>
                    <CyclingKPIs />
                </div>

                {/* Legend Connectors */}
                <LegendConnectors isInView={isInView} />
            </div>

            {/* Bottom Legend */}
            <div className="container mx-auto px-6 mt-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-100 pt-8">
                    {LAYERS.map((layer) => (
                        <motion.div
                            key={layer.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
                            transition={{ duration: 0.5 }}
                            className="space-y-3"
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-8 h-8 rounded flex items-center justify-center"
                                    style={{ backgroundColor: `${layer.color}15`, color: layer.color }}
                                >
                                    <layer.icon size={18} />
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: layer.color }}>{layer.label}</span>
                            </div>
                            <h4 className="text-lg font-bold text-slate-900">{layer.title}</h4>
                            <p className="text-sm text-slate-500 leading-relaxed border-l-2 pl-4" style={{ borderColor: `${layer.color}30` }}>
                                {layer.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
