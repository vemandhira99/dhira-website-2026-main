import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/features/akashic-knowledge/hero";
import { Crisis } from "@/components/features/akashic-knowledge/crisis";
import { Solution } from "@/components/features/akashic-knowledge/solution";
import { Capabilities } from "@/components/features/akashic-knowledge/capabilities";
import { Story } from "@/components/features/akashic-knowledge/story";
import { Scale } from "@/components/features/akashic-knowledge/scale";

export default function AkashicKnowledgePage() {
    return (
        <main className="min-h-screen bg-[#FDFDFD] text-slate-900">
            <Navbar theme="light" />
            <Hero />
            <Crisis />
            <Solution />
            <Capabilities />
            <Story />
            <Scale />
            <Footer />
        </main>
    );
}
