"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { AkashicHero } from "@/components/features/platform/hero";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import AkashicEngine from "@/components/features/platform/engine";
import dynamicImport from "next/dynamic";

const AkashicSchematic = dynamicImport(
    () => import("@/components/features/platform/schematic"),
    { ssr: false }
);

const AkashicInAction = dynamicImport(
    () => import("@/components/features/platform/in-action"),
    { ssr: false }
);

const AkashicModuleStack = dynamicImport(
    () => import("@/components/features/platform/module-stack"),
    { ssr: false }
);

const AkashicChallenge = dynamicImport(
    () => import("@/components/features/platform/challenge"),
    { ssr: false }
);

const AkashicImpact = dynamicImport(
    () => import("@/components/features/platform/impact"),
    { ssr: false }
);

export const dynamic = 'force-dynamic';

export default function PlatformPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "start end"]
    });

    // Hero recess effect: fade and scale down as user scrolls to next section
    const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.95]);

    return (
        <main ref={containerRef} className="min-h-screen bg-[#FDFDFD]">
            <Navbar theme="light" />

            <div className="relative">
                <motion.div
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="sticky top-0 h-screen z-0"
                >
                    <AkashicHero />
                </motion.div>

                <div className="relative z-10">
                    <AkashicInAction />
                    <AkashicEngine />
                    <AkashicSchematic />
                    <AkashicModuleStack />
                    <AkashicChallenge />
                    <AkashicImpact />
                    <Footer />
                </div>
            </div>
        </main>
    );
}
