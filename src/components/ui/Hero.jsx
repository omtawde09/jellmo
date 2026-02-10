import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero({ onStartChat }) {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center justify-center">
            {/* Background Gradients */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] animate-pulse delay-1000"></div>
                <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] rounded-full bg-blue-500/10 blur-[100px] animate-pulse delay-700"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-zinc-400 mb-8 backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/50 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        Semantic Reasoning vs. Token Prediction
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-6 leading-tight">
                        From Token Prediction <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400">
                            to World Modeling
                        </span>
                    </h1>

                    <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed">
                        A conceptual demonstration of JEPA-style representation learning.
                        Moving beyond next-token prediction to true semantic understanding.
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button
                            onClick={onStartChat}
                            size="lg"
                            className="h-12 px-8 text-base rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all hover:scale-105"
                        >
                            Talk to Neural Model
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>

                        <div className="flex gap-4">
                            <Button
                                variant="outline"
                                size="lg"
                                asChild
                                className="h-12 px-6 text-base rounded-full border-white/10 bg-white/5 hover:bg-white/10 text-foreground backdrop-blur-sm hover:text-white"
                            >
                                <a href="#demo">
                                    <Play className="mr-2 h-4 w-4 fill-current" />
                                    Live Demo
                                </a>
                            </Button>
                            <Button
                                variant="ghost"
                                size="lg"
                                asChild
                                className="h-12 px-6 text-base rounded-full text-muted-foreground hover:text-white hover:bg-white/5"
                            >
                                <a href="#concept">
                                    <FileText className="mr-2 h-4 w-4" />
                                    How It Works
                                </a>
                            </Button>
                        </div>
                    </div>

                    <p className="mt-12 text-xs text-zinc-600 max-w-md mx-auto">
                        Disclaimer: This demo simulates JEPA-style reasoning based on published research. It does not run the original Meta i-JEPA model.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
