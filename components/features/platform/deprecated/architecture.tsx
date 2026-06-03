"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
    Environment,
    Html,
    RoundedBox,
} from "@react-three/drei";
import * as THREE from "three";
import { useSpring, animated } from "@react-spring/three";
import { useInView } from "framer-motion";

// --- Particle Vortex Component ---
function ParticleVortex({ active }: { active: boolean }) {
    const particlesRef = useRef<THREE.Points>(null);
    const particleCount = 200;

    const { positions, colors } = useMemo(() => {
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            // Spawn particles in a cylinder around the center
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 0.4;
            positions[i3] = Math.cos(angle) * radius;     // x
            positions[i3 + 1] = Math.random() * 4 - 2;    // y (spread vertically)
            positions[i3 + 2] = Math.sin(angle) * radius; // z
        }

        return { positions, colors };
    }, []);

    useFrame((state, delta) => {
        if (!particlesRef.current || !active) return;

        const posArray = particlesRef.current.geometry.attributes.position.array as Float32Array;
        const colArray = particlesRef.current.geometry.attributes.color.array as Float32Array;

        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;

            // Move particles upward
            posArray[i3 + 1] += delta * 0.5;

            // Reset to bottom when reaching top
            if (posArray[i3 + 1] > 2) {
                posArray[i3 + 1] = -2;
            }

            // Color gradient based on Y position
            const y = posArray[i3 + 1];
            if (y < -0.5) {
                // Bottom: Dark Grey
                colArray[i3] = 0.3;
                colArray[i3 + 1] = 0.3;
                colArray[i3 + 2] = 0.3;
            } else if (y < 0.5) {
                // Middle: Cyan
                colArray[i3] = 0.06;
                colArray[i3 + 1] = 0.71;
                colArray[i3 + 2] = 0.83;
            } else {
                // Top: White
                colArray[i3] = 1;
                colArray[i3 + 1] = 1;
                colArray[i3 + 2] = 1;
            }
        }

        particlesRef.current.geometry.attributes.position.needsUpdate = true;
        particlesRef.current.geometry.attributes.color.needsUpdate = true;
    });

    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particleCount}
                    array={positions}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={particleCount}
                    array={colors}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                vertexColors
                transparent
                opacity={0.8}
                sizeAttenuation
            />
        </points>
    );
}

// --- Reactor Slab Component ---
interface ReactorSlabProps {
    position: [number, number, number];
    label: string;
    sublabel: string;
    targetY: number;
    active: boolean;
}

function ReactorSlab({ position, label, sublabel, targetY, active }: ReactorSlabProps) {
    const meshRef = useRef<THREE.Mesh>(null);

    // Spring animation for expansion
    const { posY } = useSpring({
        posY: active ? targetY : position[1],
        config: { mass: 1, tension: 120, friction: 14 },
    });

    return (
        <animated.group position-y={posY}>
            <RoundedBox
                ref={meshRef}
                args={[3.5, 0.4, 3.5]}
                radius={0.05}
                smoothness={4}
                castShadow
                receiveShadow
            >
                <meshPhysicalMaterial
                    color="#1e293b"
                    transmission={1}
                    thickness={3}
                    roughness={0}
                    ior={1.5}
                    envMapIntensity={1.5}
                    clearcoat={1}
                    clearcoatRoughness={0}
                />
            </RoundedBox>

            {/* Label */}
            <Html position={[2, 0, 0]} transform>
                <div
                    className="flex flex-col gap-1 transition-opacity duration-500"
                    style={{ opacity: active ? 1 : 0 }}
                >
                    <div className="whitespace-nowrap text-xs font-bold text-white tracking-wider uppercase">
                        {label}
                    </div>
                    <div className="whitespace-nowrap text-[10px] text-slate-400 font-mono">
                        {sublabel}
                    </div>
                </div>
            </Html>
        </animated.group>
    );
}

// --- Orbiting Light Component ---
function OrbitingLight() {
    const lightRef = useRef<THREE.PointLight>(null);

    useFrame((state) => {
        if (!lightRef.current) return;
        const time = state.clock.getElapsedTime();
        lightRef.current.position.x = Math.cos(time * 0.5) * 4;
        lightRef.current.position.z = Math.sin(time * 0.5) * 4;
    });

    return <pointLight ref={lightRef} position={[0, 2, 0]} intensity={2} color="#ffffff" />;
}

// --- Scene Component ---
function ReactorScene({ active }: { active: boolean }) {
    return (
        <>
            <color attach="background" args={["#020617"]} />
            <Environment preset="city" />

            {/* Lighting */}
            <ambientLight intensity={0.3} />
            <spotLight position={[5, 8, 5]} angle={0.3} penumbra={1} intensity={2} color="#3b82f6" castShadow />
            <spotLight position={[-5, 5, -5]} angle={0.4} penumbra={1} intensity={1} color="#06b6d4" />
            <OrbitingLight />

            <group>
                {/* The 3 Reactor Slabs */}
                <ReactorSlab
                    position={[0, 0.5, 0]}
                    targetY={1.2}
                    label="The Resolution Engine"
                    sublabel="Decision Intelligence. AI Logic."
                    active={active}
                />
                <ReactorSlab
                    position={[0, 0, 0]}
                    targetY={0}
                    label="The Context Fabric"
                    sublabel="Active Metadata. Semantic Governance."
                    active={active}
                />
                <ReactorSlab
                    position={[0, -0.5, 0]}
                    targetY={-1.2}
                    label="The Data Plane"
                    sublabel="Hyper-Ingestion. Hybrid Compute."
                    active={active}
                />

                {/* Particle Vortex */}
                <ParticleVortex active={active} />
            </group>
        </>
    );
}

// --- Main Export ---
export default function AkashicArchitecture() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

    return (
        <section ref={sectionRef} className="relative h-screen w-full bg-[#020617] flex items-center overflow-hidden">
            {/* Left Panel: Narrative */}
            <div className="relative w-[40%] h-full z-10 pl-12 md:pl-20 flex flex-col justify-center">
                <div className="max-w-xl space-y-6">
                    {/* Badge */}
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                        <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">
                            The Akashic OS
                        </span>
                    </div>

                    {/* Headline */}
                    <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight">
                        The Unified Intelligence Engine.
                    </h2>

                    {/* Subhead */}
                    <p className="text-lg text-slate-400 leading-relaxed">
                        Stop stitching APIs. Start engineering outcomes. A single, sovereign operating system where Governance, Engineering, and Intelligence are fused at the atomic level.
                    </p>
                </div>
            </div>

            {/* Right Panel: 3D Reactor */}
            <div className="absolute top-0 right-0 w-[60%] h-full z-0">
                <Canvas
                    shadows
                    camera={{ position: [4, 2, 8], fov: 35 }}
                    gl={{
                        antialias: true,
                        alpha: false,
                        toneMapping: THREE.ACESFilmicToneMapping,
                        toneMappingExposure: 1,
                    }}
                >
                    <ReactorScene active={isInView} />
                </Canvas>
            </div>
        </section>
    );
}
