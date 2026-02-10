import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileJson, Sparkles, RefreshCw, ChevronRight, BrainCircuit, AlignLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TextShimmer } from '@/components/ui/text-shimmer';

const SAMPLE_IMAGES = [
    {
        id: 1,
        url: "https://images.unsplash.com/photo-1546527868-ccb7ee7dfa6a?q=80&w=2070&auto=format&fit=crop",
        label: "Puppy in Grass",
        tokenOutput: "A small puppy is sitting on green grass. The puppy has brown and white fur. The sun is shining. It looks cute. The grass is green.",
        jepaReasoning: "The image features a juvenile canine (Canis lupus familiaris) in an outdoor environment. The subject's posture suggests a relaxed state. Lighting indicates daytime. No immediate threats detected. The entity is likely a domestic pet.",
        jepaLatent: {
            entity: "dog",
            attributes: ["juvenile", "brown_white_coat", "sitting"],
            environment: { type: "outdoor", surface: "grass", lighting: "natural" },
            relations: { subject_to_ground: "contact", subject_to_observer: "facing" },
            invariant_state: "safe_interaction"
        }
    },
    {
        id: 2,
        url: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1974&auto=format&fit=crop",
        label: "Coffee Shop",
        tokenOutput: "A cup of coffee on a table. There is a laptop next to it. People are in the background. It is a cafe. The coffee has foam.",
        jepaReasoning: "Scene identified as a commercial social space (cafe). Primary object: beverage container with latte art. Secondary object: portable computer. Context implies work or social activity. Atmosphere is calm.",
        jepaLatent: {
            entity: "beverage",
            context: "cafe",
            objects: ["cup", "laptop", "table"],
            agents: ["background_people"],
            activity: "work_study",
            ambience: "indoor_warm"
        }
    }
];

export default function LiveDemo() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [activeTab, setActiveTab] = useState('latent');
    const [tokenStream, setTokenStream] = useState("");
    const [jepaStream, setJepaStream] = useState("");

    const handleImageSelect = (img) => {
        setSelectedImage(img);
        setIsAnalyzing(true);
        setTokenStream("");
        setJepaStream("");

        // Simulate Analysis
        setTimeout(() => {
            setIsAnalyzing(false);
            streamText(img.tokenOutput, setTokenStream);
            streamText(img.jepaReasoning, setJepaStream);
        }, 1500);
    };

    const streamText = (fullText, setter) => {
        let i = 0;
        const interval = setInterval(() => {
            setter(fullText.slice(0, i + 1));
            i++;
            if (i >= fullText.length) clearInterval(interval);
        }, 30);
    };

    const reset = () => {
        setSelectedImage(null);
        setTokenStream("");
        setJepaStream("");
    };

    return (
        <section id="demo" className="py-24 bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase mb-4 border border-primary/20">
                        Interactive Simulation
                    </span>
                    <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                        Experience the Difference
                    </h2>
                    <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                        Upload an image to see how a Token-Based model describes it vs. how a JEPA-style model reasons about it.
                    </p>
                </div>

                {!selectedImage ? (
                    <div className="max-w-3xl mx-auto bg-white/5 rounded-2xl border border-dashed border-white/10 p-12 text-center hover:border-primary/50 transition-colors">
                        <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-foreground mb-2">Select an Image to Analyze</h3>
                        <p className="text-muted-foreground mb-8">Choose one of our sample images to simulate the inference process.</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {SAMPLE_IMAGES.map((img) => (
                                <button
                                    key={img.id}
                                    onClick={() => handleImageSelect(img)}
                                    className="group relative rounded-xl overflow-hidden aspect-video border border-white/10 hover:shadow-lg hover:shadow-primary/20 transition-all"
                                >
                                    <img src={img.url} alt={img.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="text-white font-medium flex items-center gap-2">
                                            Analyze <ChevronRight className="w-4 h-4" />
                                        </span>
                                    </div>
                                    <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md px-2 py-1 rounded text-xs font-semibold text-white border border-white/10">
                                        {img.label}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-12 gap-8">
                        {/* Input Column */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-white/5 rounded-2xl p-4 border border-white/10 shadow-sm">
                                <div className="aspect-video rounded-lg overflow-hidden bg-black/50 relative mb-4">
                                    <img src={selectedImage.url} alt="Input" className="w-full h-full object-cover" />
                                    {isAnalyzing && (
                                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
                                            <div className="flex flex-col items-center text-white">
                                                <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mb-2" />
                                                <span className="text-sm font-medium animate-pulse text-primary">Processing World Model...</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <button
                                    onClick={reset}
                                    className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-white/10 text-muted-foreground hover:text-white hover:bg-white/5 transition"
                                >
                                    <RefreshCw className="w-4 h-4" /> Try Another Image
                                </button>
                            </div>
                        </div>

                        {/* Output Column */}
                        <div className="lg:col-span-8 grid md:grid-cols-2 gap-6">

                            {/* Token Based Output */}
                            <div className="bg-card rounded-2xl border border-border overflow-hidden flex flex-col h-[400px]">
                                <div className="px-6 py-4 border-b border-border bg-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <AlignLeft className="w-4 h-4 text-muted-foreground" />
                                        <h3 className="font-semibold text-foreground">Token-Based Output</h3>
                                    </div>
                                    <span className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">Standard</span>
                                </div>
                                <div className="p-6 font-mono text-sm text-muted-foreground leading-relaxed overflow-y-auto flex-1">
                                    {isAnalyzing ? (
                                        <TextShimmer className="text-sm font-medium text-muted-foreground" duration={1.5}>
                                            Generating response...
                                        </TextShimmer>
                                    ) : (
                                        tokenStream
                                    )}
                                    <span className="inline-block w-2 h-4 bg-muted-foreground ml-1 animate-pulse" />
                                </div>
                            </div>

                            {/* JEPA Output */}
                            <div className="bg-card rounded-2xl border border-primary/30 shadow-lg shadow-primary/5 overflow-hidden flex flex-col h-[400px]">
                                <div className="px-6 py-3 border-b border-white/5 bg-primary/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                    <div className="flex items-center gap-2">
                                        <BrainCircuit className="w-4 h-4 text-primary" />
                                        <h3 className="font-semibold text-foreground">JEPA-Style Reasoning</h3>
                                    </div>
                                    <div className="flex p-0.5 bg-black/20 rounded-lg">
                                        <button
                                            onClick={() => setActiveTab('latent')}
                                            className={cn(
                                                "px-3 py-1 text-xs font-medium rounded-md transition-all",
                                                activeTab === 'latent' ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:text-white"
                                            )}
                                        >
                                            Latent Rep
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('reasoning')}
                                            className={cn(
                                                "px-3 py-1 text-xs font-medium rounded-md transition-all",
                                                activeTab === 'reasoning' ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:text-white"
                                            )}
                                        >
                                            Reasoning
                                        </button>
                                    </div>
                                </div>

                                <div className="p-6 overflow-y-auto flex-1 bg-gradient-to-br from-card to-primary/5">
                                    {isAnalyzing ? (
                                        <div className="h-full flex flex-col items-center justify-center text-primary space-y-3">
                                            <Sparkles className="w-8 h-8 animate-pulse" />
                                            <span className="text-xs font-medium uppercase tracking-widest opacity-70">Constructing Representation</span>
                                        </div>
                                    ) : (
                                        <AnimatePresence mode="wait">
                                            {activeTab === 'latent' ? (
                                                <motion.div
                                                    key="latent"
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -10 }}
                                                    className="space-y-4"
                                                >
                                                    <div className="bg-black/50 rounded-lg p-4 font-mono text-xs text-primary/80 overflow-x-auto border border-white/5">
                                                        <pre>{JSON.stringify(selectedImage.jepaLatent, null, 2)}</pre>
                                                    </div>
                                                    <div className="text-xs text-muted-foreground italic text-center">
                                                        *Visualizing high-dimensional latent state
                                                    </div>
                                                </motion.div>
                                            ) : (
                                                <motion.div
                                                    key="reasoning"
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -10 }}
                                                    className="font-sans text-sm text-foreground leading-relaxed"
                                                >
                                                    {jepaStream}
                                                    <span className="inline-block w-2 h-4 bg-primary ml-1 animate-pulse" />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
