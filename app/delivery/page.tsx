"use client";

import { Navbar } from "@/components/layout/navbar";
import { DeliveryHero } from "@/components/features/delivery/DeliveryHero";
import { DeliveryFriction } from "@/components/features/delivery/DeliveryFriction";
import { DeliveryFocus } from "@/components/features/delivery/DeliveryFocus";
import { DeliveryEngine } from "@/components/features/delivery/DeliveryEngine";
import { DeliveryAdvantage } from "@/components/features/delivery/DeliveryAdvantage";
import { DeliveryImpact } from "@/components/features/delivery/DeliveryImpact";
import { DeliveryCTA } from "@/components/features/delivery/DeliveryCTA";
import { Footer } from "@/components/layout/footer";

export default function DeliveryPage() {
    return (
        <main className="bg-[#FDFDFD] min-h-screen text-slate-900 selection:bg-blue-600/10 selection:text-blue-900">
            <Navbar theme="light" />

            <div className="relative">
                <DeliveryHero />
                <DeliveryFriction />
                <DeliveryFocus />
                <DeliveryEngine />
                <DeliveryAdvantage />
                <DeliveryImpact />
                <DeliveryCTA />
            </div>

            <Footer />
        </main>
    );
}
