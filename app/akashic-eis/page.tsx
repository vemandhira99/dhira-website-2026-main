"use client";

import { Navbar } from '@/components/layout/navbar';
import { Hero } from '@/components/features/akashic-eis/hero';
import { Crisis } from '@/components/features/akashic-eis/crisis';
import { Solution } from '@/components/features/akashic-eis/solution';
import { Capabilities } from '@/components/features/akashic-eis/capabilities';
import { MondayMorning } from '@/components/features/akashic-eis/monday-morning';
import { PromiseSection } from '@/components/features/akashic-eis/promise';
import { Footer } from '@/components/features/akashic-eis/footer';

export default function AkashicEISPage() {
    return (
        <main className="min-h-screen bg-[#FDFDFD] text-slate-900 selection:bg-blue-100">
            <Navbar theme="light" />

            <Hero />
            <Crisis />
            <Solution />
            <Capabilities />
            <MondayMorning />
            <PromiseSection />
            <Footer />
        </main>
    );
}
