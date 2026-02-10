import React from 'react';
import { motion } from 'framer-motion';
import { Box, Layers, Zap, Brain } from 'lucide-react';

const ComparisonCard = ({ title, icon: Icon, features, type }) => (
    <div className={`p-8 rounded-2xl border ${type === 'token' ? 'border-border bg-card' : 'border-primary/20 bg-primary/5'} h-full transition-all hover:shadow-lg hover:shadow-primary/5`}>
        <div className="flex items-center gap-3 mb-6">
            <div className={`p-3 rounded-lg ${type === 'token' ? 'bg-muted text-muted-foreground' : 'bg-primary/20 text-primary'}`}>
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-foreground">{title}</h3>
        </div>
        <ul className="space-y-4">
            {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-muted-foreground text-sm">
                    <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${type === 'token' ? 'bg-muted-foreground' : 'bg-primary'}`} />
                    <span>{feature}</span>
                </li>
            ))}
        </ul>
    </div>
);

export default function ConceptComparison() {
    return (
        <section id="concept" className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                        Two Paradigms of AI Reasoning
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Understanding the fundamental shift from surface-level token prediction to deep semantic world modeling.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <ComparisonCard
                            title="Next-Token Prediction"
                            icon={Layers}
                            type="token"
                            features={[
                                "Predicts the next word or pixel based on immediate context.",
                                "Learns surface-level statistical correlations.",
                                "Reasoning is often tied to text generation.",
                                "Sensitive to noise and distribution shifts in input data."
                            ]}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <ComparisonCard
                            title="JEPA-Style Representation"
                            icon={Brain}
                            type="jepa"
                            features={[
                                "Predicts abstract representations in latent space.",
                                "Learns underlying semantic structure and physics.",
                                "Reasoning happens in a world-model before decoding.",
                                "Robust to noise; focuses on essential information."
                            ]}
                        />
                    </motion.div>
                </div>

                {/* Diagram Area */}
                <div className="mt-16 p-8 bg-zinc-900/50 rounded-2xl border border-zinc-800 flex flex-col items-center backdrop-blur-sm">
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-8">Conceptual Architecture</h3>
                    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 w-full justify-center">
                        <div className="text-center">
                            <div className="w-24 h-24 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center shadow-sm mx-auto mb-4">
                                <Box className="w-10 h-10 text-zinc-600" />
                            </div>
                            <span className="text-sm font-medium text-zinc-400">Input (Image)</span>
                        </div>

                        <div className="hidden md:block flex-1 h-px bg-zinc-800 relative max-w-[100px]">
                            <ArrowRight className="absolute -right-2 -top-2.5 text-zinc-800 w-5 h-5" />
                        </div>
                        <ArrowRight className="md:hidden text-zinc-800 w-6 h-6 rotate-90" />

                        <div className="text-center relative">
                            <div className="absolute -top-3 -right-3">
                                <span className="flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/50 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                                </span>
                            </div>
                            <div className="w-32 h-32 bg-primary/20 border border-primary/20 rounded-xl flex items-center justify-center shadow-lg shadow-primary/10 mx-auto mb-4 text-primary">
                                <Zap className="w-12 h-12" />
                            </div>
                            <span className="text-sm font-bold text-primary block">Abstract Representation</span>
                            <span className="text-xs text-primary/70">(World Model)</span>
                        </div>

                        <div className="hidden md:block flex-1 h-px bg-zinc-800 relative max-w-[100px]">
                            <ArrowRight className="absolute -right-2 -top-2.5 text-zinc-800 w-5 h-5" />
                        </div>
                        <ArrowRight className="md:hidden text-zinc-800 w-6 h-6 rotate-90" />

                        <div className="text-center">
                            <div className="w-24 h-24 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center shadow-sm mx-auto mb-4">
                                <div className="space-y-1">
                                    <div className="w-12 h-1 bg-zinc-800 rounded"></div>
                                    <div className="w-8 h-1 bg-zinc-800 rounded"></div>
                                    <div className="w-10 h-1 bg-zinc-800 rounded"></div>
                                </div>
                            </div>
                            <span className="text-sm font-medium text-zinc-400">Reasoned Explanation</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ArrowRight({ className }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
    )
}

