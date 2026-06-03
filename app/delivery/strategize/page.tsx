"use client";

import { DeliveryNavbar } from "@/components/features/delivery/DeliveryNavbar";
import { HeroSection } from "@/components/features/strategize/HeroSection";
import { ReadinessAudit } from "@/components/features/strategize/ReadinessAudit";
import { SovereignBlueprint } from "@/components/features/strategize/SovereignBlueprint";
import { GovernanceFramework } from "@/components/features/strategize/GovernanceFramework";
import { Footer } from "@/components/layout/footer";

export default function StrategizePage() {
    return (
        <main className="min-h-screen bg-[#FDFDFD] text-slate-900 selection:bg-[#D4AF37]/20 selection:text-slate-900">
            <DeliveryNavbar pillar="strategize" />

            <HeroSection />
            <ReadinessAudit />
            <SovereignBlueprint />
            <GovernanceFramework />

            <Footer />
        </main>
    );
}
