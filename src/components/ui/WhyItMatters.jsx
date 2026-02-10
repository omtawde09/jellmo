import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function WhyItMatters() {
    const benefits = [
        {
            title: "Separation of Perception & Language",
            description: "Allows the model to understand the world's physics without being constrained by the limits of language tokenization."
        },
        {
            title: "Efficient Intelligence",
            description: "Achieves high-level reasoning with significantly smaller model sizes and less training data."
        },
        {
            title: "Reduced Hallucination",
            description: "By grounding predictions in a consistent world model, the system is less prone to making up plausible-sounding but incorrect facts."
        },
        {
            title: "Better Generalization",
            description: "Learns invariant features that apply across different contexts, rather than just memorizing surface patterns."
        }
    ];

    return (
        <section id="why" className="py-24 bg-zinc-900 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-foreground mb-8">Why This Matters</h2>
                        <div className="space-y-8">
                            {benefits.map((benefit, idx) => (
                                <div key={idx} className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <CheckCircle2 className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-foreground">{benefit.title}</h3>
                                        <p className="text-muted-foreground mt-1">{benefit.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-xl opacity-50"></div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative p-10 bg-black/40 backdrop-blur-md rounded-2xl shadow-xl border border-white/10 text-center"
                        >
                            <div className="text-6xl text-primary/20 font-serif absolute top-4 left-6">"</div>
                            <blockquote className="relative z-10 text-2xl font-medium text-foreground leading-relaxed font-serif italic">
                                LLMs learn how text continues.<br />
                                <span className="text-primary">JEPA learns how the world works.</span>
                            </blockquote>
                            <div className="mt-6 font-semibold text-muted-foreground text-sm tracking-wide uppercase">
                                Core Philosophy
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
