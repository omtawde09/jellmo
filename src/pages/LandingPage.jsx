import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/ui/Hero';
import ConceptComparison from '../components/ui/ConceptComparison';
import LiveDemo from '../components/ui/LiveDemo';
import WhyItMatters from '../components/ui/WhyItMatters';
import { DemoOne, ChatInputDemo, HeroScrollDemo, DisplayCardsDemo, ShaderLinesDemo } from '../components/demo';

export default function LandingPage({ onStartChat }) {
    return (
        <div className="bg-transparent min-h-screen font-sans relative">
            <DemoOne />
            <Navbar />
            <main>
                <Hero onStartChat={onStartChat} />
                <div className="flex justify-center -mt-10 mb-20 relative z-10 px-4">
                    <ChatInputDemo />
                </div>
                <HeroScrollDemo />
                <ConceptComparison />
                <LiveDemo />
                <DisplayCardsDemo />
                <div className="py-20 px-4 max-w-7xl mx-auto">
                    <div className="mb-8 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">Pipeline Visualization</h2>
                        <p className="text-gray-500">Abstract representation of the joint embedding architecture</p>
                    </div>
                    <ShaderLinesDemo />
                </div>
                <WhyItMatters />
            </main>
            <Footer />
        </div>
    );
}
