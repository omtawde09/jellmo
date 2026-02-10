import React from 'react';
import { BrainCircuit } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-background/50 backdrop-blur-xl border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center space-x-2">
                        <BrainCircuit className="h-6 w-6 text-primary" />
                        <span className="text-xl font-bold tracking-tight text-foreground">Jellmo</span>
                    </div>
                    <div className="hidden md:flex space-x-8 text-sm font-medium text-muted-foreground">
                        <a href="#concept" className="hover:text-primary transition-colors">Concept</a>
                        <a href="#demo" className="hover:text-primary transition-colors">Live Demo</a>
                        <a href="#why" className="hover:text-primary transition-colors">Why It Matters</a>
                    </div>
                    <a
                        href="https://github.com/facebookresearch/jepa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold px-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition border border-white/5"
                    >
                        Research Paper
                    </a>
                </div>
            </div>
        </nav>
    );
}
