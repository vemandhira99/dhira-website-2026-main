"use client";

import { Navbar } from '@/components/layout/navbar';
import { Hero } from '@/components/features/home/hero';
import { Mainframe } from '@/components/features/home/mainframe';
import { ProblemSection } from '@/components/features/home/problem-section';
import { DecisionBridge } from '@/components/features/home/decision-bridge';
import { AkashicCore } from '@/components/features/home/akashic-core';
import { IntelligentTransformation } from '@/components/features/home/intelligent-transformation';
import { ProofAtScale } from '@/components/features/home/proof-at-scale';
import VelocityTunnel from '@/components/features/home/velocity-tunnel';
import { Footer } from '@/components/layout/footer';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Home() {
    const containerRef = useRef(null);
    const { scrollY } = useScroll();

    // Transform for smooth dashboard entrance
    const dashboardScale = useTransform(scrollY, [0, 400], [0.85, 1]);
    const dashboardOpacity = useTransform(scrollY, [0, 200], [0.3, 1]);

    return (
        <main className="min-h-screen bg-[#FDFDFD]" ref={containerRef}>
            <Navbar theme="light" />

            {/* Scroll Interaction: Sticky Hero + Overlap */}
            <div className="relative">
                <div className="sticky top-0 h-screen z-0">
                    <Hero />
                </div>
                <motion.div
                    className="relative z-10"
                    style={{
                        scale: dashboardScale,
                        opacity: dashboardOpacity
                    }}
                >
                    <Mainframe />
                    <ProblemSection />
                    <DecisionBridge />
                    <AkashicCore />
                    <IntelligentTransformation />
                    <ProofAtScale />
                    <VelocityTunnel />
                    <Footer />
                </motion.div>
            </div>
        </main>
    );
}