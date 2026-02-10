import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-zinc-950 border-t border-white/5 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p className="text-sm text-muted-foreground mb-2">
                    JEPA-style reasoning simulation inspired by Meta AI research.
                </p>
                <p className="text-xs text-zinc-600">
                    Not affiliated with Meta or Google. A conceptual demonstration.
                </p>
            </div>
        </footer>
    );
}
