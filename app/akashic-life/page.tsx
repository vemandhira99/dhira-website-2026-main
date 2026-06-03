import { Hero } from "@/components/features/akashic-life/hero";
import { Crisis } from "@/components/features/akashic-life/crisis";
import { Solution } from "@/components/features/akashic-life/solution";
import { Simulation } from "@/components/features/akashic-life/simulation";
import { Story } from "@/components/features/akashic-life/story";
import { Scale } from "@/components/features/akashic-life/scale";
import { Footer } from "@/components/features/akashic-life/footer";
import { Navbar } from "@/components/layout/navbar";

export default function AkashicLifePage() {
    return (
        <main className="bg-white min-h-screen">
            <Navbar theme="light" />
            <Hero />
            <Crisis />
            <Solution />
            <Simulation />
            <Story />
            <Scale />
            <Footer />
        </main>
    );
}
