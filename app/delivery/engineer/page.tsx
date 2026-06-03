"use client";

import { PillarNavbar } from "@/components/ui/pillar-navbar";
import { HeroSection } from "@/components/features/engineer/HeroSection";
import { PlatformDeployment } from "@/components/features/engineer/PlatformDeployment";
import { LegacyModernization } from "@/components/features/engineer/LegacyModernization";
import { CustomAccelerators } from "@/components/features/engineer/CustomAccelerators";
import { Footer } from "@/components/layout/footer";

const NAV_ITEMS = [
    { id: "fold-1", label: "Infrastructure Mandate", step: "00" },
    { id: "fold-2", label: "Platform Deployment", step: "01" },
    { id: "fold-3", label: "Legacy Modernization", step: "02" },
    { id: "fold-4", label: "Custom Accelerators", step: "03" },
];

export default function EngineerPage() {
    return (
        <main className="min-h-screen bg-[#FDFDFD] text-slate-900 selection:bg-blue-600/10 selection:text-blue-600">
            <PillarNavbar pillar="Engineering" items={NAV_ITEMS} />

            <HeroSection />
            <PlatformDeployment />
            <LegacyModernization />
            <CustomAccelerators />

            <Footer />
        </main>
    );
}
