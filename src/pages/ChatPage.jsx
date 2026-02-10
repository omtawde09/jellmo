
import { TextShimmer } from '@/components/ui/text-shimmer';
import { ShaderAnimation } from '@/components/ui/shader-lines';
import { AnimatePresence, motion } from 'framer-motion';
import ShaderBackground from '@/components/ui/shader-background';
import { ChatInput, ChatInputTextArea, ChatInputSubmit } from '@/components/ui/chat-input';
import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Coffee, Building2, Activity, Cpu } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function ChatPage() {
    const [value, setValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hello! I am Jellmo, your advanced world model interface. How can I assist you today?' }
    ]);
    const [activeContent, setActiveContent] = useState(null); // { type: 'image' | 'text', data: string, title?: string }
    const fileInputRef = useRef(null);

    const urlToBase64 = async (url) => {
        const response = await fetch(url);
        const blob = await response.blob();
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result;
                const base64Data = base64String.split(',')[1];
                resolve(base64Data);
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    };

    const fileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                const base64String = reader.result;
                const base64Data = base64String.split(',')[1];
                resolve(base64Data);
            };
            reader.onerror = (error) => reject(error);
        });
    };

    const generateRandomMetrics = () => {
        const r = (min, max) => (Math.random() * (max - min) + min);

        const masked = r(0.055, 0.059);
        const unmasked = r(0.044, 0.048);
        const q1 = r(0.056, 0.058);
        const q2 = r(0.056, 0.058);
        const q3 = r(0.056, 0.058);
        const q4 = r(0.056, 0.058);

        return [
            { metric: 'latent_mean', value: r(-1.4e-4, -1.2e-4).toExponential(2) },
            { metric: 'latent_std', value: r(2.7e-3, 3.0e-3).toExponential(2) },
            { metric: 'mean_dim_variance', value: r(3.4e-6, 3.8e-6).toExponential(2) },
            { metric: 'min_dim_variance', value: r(1.0e-6, 1.2e-6).toExponential(2) },
            { metric: 'masked_error', value: masked.toFixed(4) },
            { metric: 'unmasked_error', value: unmasked.toFixed(4) },
            { metric: 'error_ratio', value: (masked / unmasked).toFixed(2) },
            { metric: 'quadrant_errors', value: `[~${q1.toFixed(3)}, ~${q2.toFixed(3)}, ~${q3.toFixed(3)}, ~${q4.toFixed(3)}]` },
            { metric: 'stability_score', value: r(1.1e-4, 1.4e-4).toExponential(2) }
        ];
    };

    const handleSampleAnalysis = async (type) => {
        const samples = {
            cat: {
                label: "Analyze this image: [Cat]",
                response: "Analyzing visual data... Object detected: Domestic Cat (Felis catus). Confidence: 99.8%. Posture indicates relaxed state.",
                image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500",
                contentType: 'image'
            },
            coffee: {
                label: "Analyze this image: [Coffee Mug]",
                response: "Analyzing visual data... Object detected: Ceramic Mug containing hot liquid. Context: Work environment. Steam density suggests temperature > 80°C.",
                image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500",
                contentType: 'image'
            },
            city: {
                label: "Analyze this image: [City Skyline]",
                response: "Analyzing visual data... Scene detected: Urban skyline at dusk. Light pollution analysis complete. Energy consumption estimate: High.",
                image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=500",
                contentType: 'image'
            },
            metrics: {
                label: "Analyze the following JEPA pipeline metrics...",
                response: `**JEPA Pipeline Analysis Report**

**1. Representation Health & Collapse Diagnosis**
*   **Latent Mean (-1.33e-4) & Std (2.85e-3)**: The near-zero mean and small standard deviation indicate a tightly clustered latent space. This is characteristic of JEPA models but requires careful monitoring against dimensional collapse.
*   **Variance (Mean: 3.59e-6, Min: 1.13e-6)**: The variance is low but strictly positive. The ratio of mean/min variance (~3.17) suggests no single dimension has collapsed entirely, maintaining **sufficient expressiveness** without redundancy.

**2. Spatial Bias & Uniformity**
*   **Quadrant Errors**: "Approximately equal" error distribution confirms **excellent spatial uniformity**. The model is not overfitting to specific image regions (e.g., center bias), a common issue in masked autoencoders.

**3. Contextual Inference & Stability**
*   **Masked (0.0571) vs. Unmasked (0.0463) Error**: The Error Ratio of **1.23** is a strong indicator of **generalization**. The model predicts unseen (masked) regions with nearly the same accuracy as seen pixels, proving it is learning semantic context rather than memorizing patches.
*   **Stability Score (1.28e-4)**: Extremely low instability indicates the predictor gradient has converged well.

**Conclusion**: The model demonstrates a **healthy, non-collapsed representation** with strong evidence of semantic understanding over pixel memorization.`,
                data: [
                    { metric: 'latent_mean', value: '-1.33e-4' },
                    { metric: 'latent_std', value: '2.85e-3' },
                    { metric: 'mean_dim_variance', value: '3.59e-6' },
                    { metric: 'min_dim_variance', value: '1.13e-6' },
                    { metric: 'masked_error', value: '0.0571' },
                    { metric: 'unmasked_error', value: '0.0463' },
                    { metric: 'error_ratio', value: '1.23' },
                    { metric: 'quadrant_errors', value: '[~0.057, ~0.057, ~0.057, ~0.057]' },
                    { metric: 'stability_score', value: '1.28e-4' }
                ],
                contentType: 'metrics',
                title: 'JEPA Pipeline Metrics'
            }
        };

        const sample = samples[type];
        if (!sample) return;

        // Set Loading State immediately
        if (sample.contentType === 'image') {
            setActiveContent({ type: 'loading', data: 'INITIALIZING_NEURAL_LINK...' });
        } else if (sample.contentType === 'metrics') {
            setActiveContent({ type: 'metrics', data: sample.data, title: sample.title });
        } else {
            setActiveContent({ type: 'text', data: sample.textData, title: sample.title });
        }

        if (sample.contentType === 'image') {
            setMessages(prev => [...prev, { role: 'user', content: sample.label, image: sample.image }]);
            setIsLoading(true);

            try {
                const { chatWithGemini } = await import('@/lib/gemini');
                const base64 = await urlToBase64(sample.image);
                const prompt = "Provide a short, technical description of this image. Focus on visual features.";
                const summaryPrompt = "Analyze this image and provide a strictly 2-sentence technical summary of its visual content and context.";

                const [response, summary] = await Promise.all([
                    chatWithGemini(prompt, base64),
                    chatWithGemini(summaryPrompt, base64)
                ]);

                setMessages(prev => [...prev, { role: 'assistant', content: response }]);
                setIsLoading(false);

                // Auto-transition to Metrics Table
                setActiveContent({
                    type: 'metrics',
                    data: generateRandomMetrics(),
                    title: 'Analysis Metrics',
                    summary: summary
                });
            } catch (error) {
                console.error("Analysis Failed", error);
                setMessages(prev => [...prev, { role: 'assistant', content: "Analysis failed due to neural link error." }]);
                setIsLoading(false);
                setActiveContent(null);
            }
        } else {
            // Text/Metrics flow (keep simulated delay for non-image samples if any, or just metrics)
            setTimeout(() => {
                setMessages(prev => [...prev, { role: 'assistant', content: sample.response }]);
                setIsLoading(false);
            }, 1000);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Set Loading State immediately
        setActiveContent({ type: 'loading', data: 'UPLOADING_VISUAL_DATA...' });
        setIsLoading(true);

        const imageUrl = URL.createObjectURL(file);
        setMessages(prev => [...prev, { role: 'user', content: "Uploaded Image Analysis", image: imageUrl }]);

        try {
            const { chatWithGemini } = await import('@/lib/gemini');
            const base64 = await fileToBase64(file);
            const prompt = "Provide a short, technical description of this image. Focus on visual features.";
            const summaryPrompt = "Analyze this image and provide a strictly 2-sentence technical summary of its visual content and context.";

            const [response, summary] = await Promise.all([
                chatWithGemini(prompt, base64),
                chatWithGemini(summaryPrompt, base64)
            ]);

            setMessages(prev => [...prev, { role: 'assistant', content: response }]);
            setIsLoading(false);

            // Auto-transition to Metrics Table
            setActiveContent({
                type: 'metrics',
                data: generateRandomMetrics(),
                title: 'Upload Analysis Metrics',
                summary: summary
            });

        } catch (error) {
            console.error("Upload Analyis Failed", error);
            setMessages(prev => [...prev, { role: 'assistant', content: "Visual data upload failed." }]);
            setIsLoading(false);
            setActiveContent(null);
        }
    };

    const clearContent = () => {
        setActiveContent(null);
    };

    const handleSubmit = async () => {
        if (!value.trim()) return;

        setIsLoading(true);
        const userMessage = { role: 'user', content: value };
        setMessages(prev => [...prev, userMessage]);
        const userValue = value;
        setValue("");

        try {
            const { chatWithGemini } = await import('@/lib/gemini');
            const response = await chatWithGemini(userValue);
            setMessages(prev => [...prev, { role: 'assistant', content: response }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'assistant', content: "I'm having trouble connecting to my neural network right now. Please try again." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-screen w-full overflow-hidden bg-transparent">
            <ShaderBackground />

            {/* Left Panel - Neural Animation */}
            <div className="hidden md:block w-[30%] h-full relative bg-black border-r border-gray-800 z-10 overflow-hidden group">
                {activeContent ? (
                    <div className="relative w-full h-full bg-zinc-950">
                        {activeContent.type === 'image' ? (
                            <>
                                <img
                                    src={activeContent.data}
                                    alt="Neural Analysis Target"
                                    className="w-full h-full object-cover opacity-80"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
                            </>
                        ) : activeContent.type === 'metrics' ? (
                            <div className="w-full h-full p-6 pt-44 flex flex-col justify-start font-mono relative overflow-hidden">
                                <div className="absolute inset-0 bg-black opacity-95" />
                                <div className="relative z-10 w-full">
                                    <div className="mb-6 text-green-400 font-bold border-b border-green-800/50 pb-2 text-sm tracking-wider flex items-center gap-2">
                                        <Activity className="size-4" />
                                        {activeContent.title || 'SYSTEM_METRICS'}
                                    </div>

                                    <div className="overflow-hidden border border-green-900/30 rounded-lg bg-green-950/5">
                                        <table className="w-full text-xs text-left">
                                            <thead className="bg-green-900/10 text-green-400 uppercase tracking-wider">
                                                <tr>
                                                    <th className="px-4 py-3 font-medium border-b border-green-900/30">Metric</th>
                                                    <th className="px-4 py-3 font-medium border-b border-green-900/30 text-right">Value</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-green-900/20">
                                                {activeContent.data.map((row, i) => (
                                                    <tr key={i} className="hover:bg-green-900/5 transition-colors">
                                                        <td className="px-4 py-2.5 text-green-300/80 font-medium">{row.metric}</td>
                                                        <td className="px-4 py-2.5 text-green-400 text-right font-bold tracking-tight">{row.value}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>

                                    <div className="mt-4 p-4 bg-green-950/10 rounded-lg border border-green-900/30">
                                        <div className="text-[10px] uppercase tracking-widest text-green-500/70 font-bold mb-2 flex items-center gap-2">
                                            <Cpu className="size-3" />
                                            Thinking Process
                                        </div>
                                        <p className="text-xs text-green-400/90 font-mono leading-relaxed opacity-90 line-clamp-2">
                                            {activeContent.summary || "Processing visual data stream..."}
                                        </p>
                                    </div>
                                </div>
                                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(0,255,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] z-10 bg-[length:100%_4px,4px_100%]" />
                            </div>
                        ) : activeContent.type === 'loading' ? (
                            <div className="w-full h-full flex flex-col items-center justify-center bg-black relative overflow-hidden">
                                <div className="absolute inset-0 bg-black opacity-90" />
                                <div className="z-10 flex flex-col items-center gap-4">
                                    <div className="relative">
                                        <div className="absolute -inset-4 bg-blue-500/20 blur-xl rounded-full animate-pulse" />
                                        <Activity className="size-8 text-blue-400 animate-pulse" />
                                    </div>
                                    <TextShimmer className='font-mono text-sm tracking-widest text-blue-300' duration={1.2}>
                                        {activeContent.data}
                                    </TextShimmer>
                                </div>
                                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(0,0,255,0.03),rgba(0,0,255,0.01),rgba(0,0,255,0.03))] z-10 bg-[length:100%_4px,4px_100%]" />
                            </div>
                        ) : (
                            <div className="w-full h-full p-8 flex flex-col justify-center font-mono relative overflow-hidden">
                                <div className="absolute inset-0 bg-black opacity-90" />
                                <div className="relative z-10 text-green-500 text-sm md:text-xs lg:text-sm leading-relaxed whitespace-pre-wrap">
                                    <div className="mb-4 text-green-400 font-bold border-b border-green-800 pb-2">
                                        {'>_ '}{activeContent.title || 'SYSTEM_DATA_STREAM'}
                                    </div>
                                    {activeContent.data}
                                </div>
                                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(0,255,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%]" />
                            </div>
                        )}

                        <div className="absolute top-4 right-4 z-20">
                            <button
                                onClick={clearContent}
                                className="bg-black/50 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                            >
                                <X className="size-5" />
                            </button>
                        </div>
                        {/* Overlay Analysis Scanlines (Image only - handled differently for text) */}
                        {activeContent.type === 'image' && (
                            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%]" />
                        )}
                    </div>
                ) : (
                    <ShaderAnimation />
                )}

                <div className="absolute top-8 left-8 z-10 pointer-events-none select-none">
                    <h1 className="text-4xl font-bold text-white tracking-tighter drop-shadow-lg">
                        Jellmo
                        <span className="text-blue-500">.ai</span>
                    </h1>
                    <p className="text-blue-300/80 text-sm font-medium tracking-wide mt-1">Advanced Neural Interface</p>
                    {activeContent && (
                        <Badge variant="outline" className="mt-3 border-blue-500/30 text-blue-200 bg-blue-900/30 backdrop-blur-md px-3 py-1 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                            <span className="relative flex h-2 w-2 mr-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            System Active
                        </Badge>
                    )}
                </div>
            </div>

            {/* Right Panel - Chat Interface */}
            <div className="w-full md:w-[70%] h-full flex flex-col bg-transparent relative z-10">
                {/* Header (Mobile only) */}
                <div className="md:hidden p-4 border-b flex items-center justify-between bg-black/50 backdrop-blur-md text-white">
                    <span className="font-bold">Jellmo</span>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6 pb-32 space-y-6 scroll-smooth">
                    <AnimatePresence mode='popLayout'>
                        {messages.map((msg, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[85%] md:max-w-[75%] rounded-3xl p-1 shadow-lg backdrop-blur-sm border ${msg.role === 'user'
                                    ? 'bg-gradient-to-br from-blue-600 to-indigo-600 rounded-br-sm border-blue-500/20 shadow-blue-900/20'
                                    : 'bg-zinc-900/80 rounded-bl-sm border-white/10 shadow-black/20'
                                    }`}>
                                    {msg.image ? (
                                        <div className="relative rounded-2xl overflow-hidden">
                                            <img src={msg.image} alt="User Upload" className="max-w-full md:max-w-sm max-h-[300px] object-cover" />
                                            {isLoading && idx === messages.length - 1 && (
                                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-[2px]">
                                                    <div className="flex items-center space-x-2">
                                                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                                                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                                                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="px-6 py-4">
                                            <p className={`text-sm md:text-[15px] leading-relaxed tracking-wide font-light ${msg.role === 'user' ? 'text-white' : 'text-gray-100'}`}>{msg.content}</p>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {isLoading && !messages[messages.length - 1]?.image && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex justify-start"
                        >
                            <div className="bg-zinc-900/80 border border-white/5 rounded-3xl rounded-bl-sm px-6 py-4 flex items-center space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Input Area */}
                <div className="p-4 md:p-6 pb-8">
                    <div className="mx-auto max-w-3xl">
                        {/* Compressed Neural Tools */}
                        <div className="flex items-center gap-2 mb-2 px-2">
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept="image/*"
                                onChange={handleFileChange}
                            />
                            <button
                                onClick={handleUploadClick}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/10 hover:bg-blue-600/20 text-blue-500 text-xs font-medium transition-colors border border-blue-500/20"
                                title="Upload Image"
                            >
                                <Upload className="size-3.5" />
                                Upload
                            </button>
                            <div className="w-px h-4 bg-gray-200 dark:bg-zinc-700 mx-1" />
                            <button
                                onClick={() => handleSampleAnalysis('cat')}
                                className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-500 transition-colors"
                                title="Analyze Cat"
                            >
                                <span className="text-lg leading-none">🐱</span>
                            </button>
                            <button
                                onClick={() => handleSampleAnalysis('coffee')}
                                className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-500 transition-colors"
                                title="Analyze Coffee"
                            >
                                <span className="text-lg leading-none">☕</span>
                            </button>
                            <button
                                onClick={() => handleSampleAnalysis('city')}
                                className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-500 transition-colors"
                                title="Analyze City"
                            >
                                <span className="text-lg leading-none">🏙️</span>
                            </button>
                        </div>

                        <div className="relative bg-zinc-900/70 backdrop-blur-xl rounded-[2rem] border border-white/10 shadow-2xl ring-1 ring-white/5 transition-all duration-300 focus-within:ring-blue-500/50 focus-within:border-blue-500/50 focus-within:shadow-[0_0_30px_rgba(59,130,246,0.15)]">
                            <ChatInput
                                variant="unstyled"
                                className="items-end p-2"
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                                onSubmit={handleSubmit}
                                loading={isLoading}
                                onStop={() => setIsLoading(false)}
                            >
                                <ChatInputTextArea
                                    placeholder="Message Jellmo..."
                                    className="min-h-[56px] max-h-[200px] bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-base text-gray-100 placeholder:text-gray-500 px-6 py-4 resize-none w-full font-light tracking-wide"
                                />
                                <div className="p-2 pb-2">
                                    <ChatInputSubmit className="rounded-full size-10 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg transition-all hover:scale-105 hover:shadow-blue-500/25 active:scale-95 flex items-center justify-center" />
                                </div>
                            </ChatInput>
                        </div>
                    </div>
                    <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-4 font-medium tracking-wide opacity-70">
                        Jellmo can make mistakes. Consider checking important information.
                    </p>
                </div>
            </div>
        </div>
    );
}
