"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Line } from "@react-three/drei";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import * as THREE from "three";

// --- 3D Components ---

function Terrain() {
    return (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
            <planeGeometry args={[20, 20, 32, 32]} />
            <meshStandardMaterial color="#f1f5f9" wireframe />
        </mesh>
    );
}

function SignalPath({ step }: { step: number }) {
    // Simple animation or state based on step
    // 0: Village (0,0,0)
    // 1: Phone -> Satellite (0, 5, 0)
    // 2: Satellite -> Hospital (5, 0, 0)

    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.002;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Village Node */}
            <Sphere position={[0, -1.8, 0]} args={[0.2, 16, 16]}>
                <meshStandardMaterial color={step >= 0 ? "#ef4444" : "#cbd5e1"} />
            </Sphere>

            {/* Satellite Node */}
            {step >= 1 && (
                <Sphere position={[0, 3, 0]} args={[0.15, 16, 16]}>
                    <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={2} />
                </Sphere>
            )}

            {/* Hospital Node */}
            <Sphere position={[4, -1.8, 0]} args={[0.3, 16, 16]}>
                <meshStandardMaterial color={step >= 2 ? "#22c55e" : "#cbd5e1"} />
            </Sphere>

            {/* Signal Lines */}
            {step >= 1 && (
                <Line
                    points={[[0, -1.8, 0], [0, 3, 0]]}
                    color="red"
                    lineWidth={2}
                    dashed
                    dashScale={10}
                    gapSize={10}
                />
            )}

            {step >= 2 && (
                <Line
                    points={[[0, 3, 0], [4, -1.8, 0]]}
                    color="#22c55e"
                    lineWidth={2}
                />
            )}
        </group>
    );
}

function Scene({ step }: { step: number }) {
    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <Terrain />
            <SignalPath step={step} />
            <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} minPolarAngle={0} />
        </>
    );
}

// --- Main Component ---

export function Simulation() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeStep, setActiveStep] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Simple scroll interaction to change step based on scroll progress
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (latest < 0.3) setActiveStep(0);
        else if (latest < 0.7) setActiveStep(1);
        else setActiveStep(2);
    });

    const steps = [
        {
            title: "No Signal. No Problem.",
            desc: "In the shadow of connectivity, Akashic Life runs 100% locally. Risk scoring happens on the device, instantly.",
        },
        {
            title: "The Sync Pulse.",
            desc: "The moment a flicker of signal appears (SMS/GPRS), critical data is compressed and burst-transmitted to the cloud.",
        },
        {
            title: "Response Triggered.",
            desc: "District hospitals are alerted before the ambulance even starts its engine. A green line of hope draws back to the village.",
        }
    ];

    return (
        <section ref={containerRef} className="relative h-[300vh] bg-slate-900 text-white">

            {/* Sticky Container for 3D Scene */}
            <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row">

                {/* Left: Narrative Overlay (Absolute on mobile, Left col on desktop) */}
                <div className="absolute inset-0 z-10 pointer-events-none md:relative md:w-1/2 flex items-center justify-center p-8">
                    <div className="max-w-md space-y-24">
                        {steps.map((s, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0.2 }}
                                animate={{ opacity: activeStep === i ? 1 : 0.2 }}
                                className="transition-opacity duration-500 bg-black/50 md:bg-transparent p-6 md:p-0 rounded-xl backdrop-blur-sm md:backdrop-blur-none"
                            >
                                <h3 className="text-3xl font-bold mb-2 text-red-500">{s.title}</h3>
                                <p className="text-slate-300 text-lg">{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right: 3D Visualization */}
                <div className="w-full h-full md:w-1/2 bg-slate-900">
                    <Canvas camera={{ position: [0, 2, 8], fov: 45 }}>
                        <Scene step={activeStep} />
                    </Canvas>
                </div>

            </div>

        </section>
    );
}
