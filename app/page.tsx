import { Hero } from '../components/landing/Hero';
import { HowItWorks } from '../components/landing/HowItWorks';
import { Features } from '../components/landing/Features';
import { PlatformReady } from '../components/landing/PlatformReady';
import { FinalCTA } from '../components/landing/FinalCTA';

export default function Home() {
    return (
        <main className="min-h-screen bg-brand-darker">
            <Hero />
            <HowItWorks />
            <Features />
            <PlatformReady />
            <FinalCTA />
        </main>
    );
}
