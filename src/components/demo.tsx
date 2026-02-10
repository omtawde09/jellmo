
import ShaderBackground from "@/components/ui/shader-background";
import { TextShimmer } from '@/components/ui/text-shimmer';

const DemoOne = () => {
    return <ShaderBackground />;
};

function TextShimmerBasic() {
    return (
        <TextShimmer className='font-mono text-sm' duration={1}>
            Generating code...
        </TextShimmer>
    );
}

function TextShimmerColor() {
    return (
        <TextShimmer
            duration={1.2}
            className='text-xl font-medium [--base-color:theme(colors.blue.600)] [--base-gradient-color:theme(colors.blue.200)] dark:[--base-color:theme(colors.blue.700)] dark:[--base-gradient-color:theme(colors.blue.400)]'
        >
            Hi, how are you?
        </TextShimmer>
    );
}

import {
    ChatInput,
    ChatInputSubmit,
    ChatInputTextArea,
} from "@/components/ui/chat-input";
import { useState } from "react";
import { toast } from "sonner";

function ChatInputDemo() {
    const [value, setValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = () => {
        setIsLoading(true);
        setTimeout(() => {
            toast(value);
            setIsLoading(false);
        }, 1000);
    };

    return (
        <div className="w-full max-w-[400px] h-full">
            <ChatInput
                variant="default"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onSubmit={handleSubmit}
                loading={isLoading}
                onStop={() => setIsLoading(false)}
            >
                <ChatInputTextArea placeholder="Type a message..." />
                <ChatInputSubmit />
            </ChatInput>
        </div>
    );
}

import { GooeyText } from "@/components/ui/gooey-text-morphing";

function GooeyTextDemo() {
    return (
        <div className="h-[200px] flex items-center justify-center bg-white/5 rounded-xl backdrop-blur-md border border-white/10">
            <GooeyText
                texts={["Design", "Engineering", "Is", "Awesome"]}
                morphTime={1}
                cooldownTime={0.25}
                className="font-bold"
                textClassName="text-4xl text-foreground"
            />
        </div>
    );
}

import { ContainerScroll } from "@/components/ui/container-scroll-animation";

function HeroScrollDemo() {
    return (
        <div className="flex flex-col overflow-hidden pb-[100px]">
            <ContainerScroll
                titleComponent={
                    <>
                        <h1 className="text-4xl font-semibold text-foreground">
                            Unleash the power of <br />
                            <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none text-foreground">
                                Scroll Animations
                            </span>
                        </h1>
                    </>
                }
            >
                <img
                    src={`https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop`}
                    alt="hero"
                    className="mx-auto rounded-2xl object-cover h-full object-left-top w-full"
                    draggable={false}
                />
            </ContainerScroll>
        </div>
    );
}

import DisplayCards from "@/components/ui/display-cards";
import { Sparkles } from "lucide-react";

const defaultCards = [
    {
        icon: <Sparkles className="size-4 text-blue-300" />,
        title: "Multimodal",
        description: "Token-based prediction",
        date: "Current Paradigm",
        iconClassName: "text-blue-500",
        titleClassName: "text-blue-500",
        className:
            "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
    {
        icon: <Sparkles className="size-4 text-blue-300" />,
        title: "JEPA",
        description: "Representation learning",
        date: "Future Paradigm",
        iconClassName: "text-blue-500",
        titleClassName: "text-blue-500",
        className:
            "[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
    {
        icon: <Sparkles className="size-4 text-blue-300" />,
        title: "Reasoning",
        description: "Planning in latent space",
        date: "Goal",
        iconClassName: "text-blue-500",
        titleClassName: "text-blue-500",
        className:
            "[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10",
    },
];

function DisplayCardsDemo() {
    return (
        <div className="flex min-h-[400px] w-full items-center justify-center py-20">
            <div className="w-full max-w-3xl flex justify-center transform scale-75 md:scale-100">
                <DisplayCards cards={defaultCards} />
            </div>
        </div>
    );
}

import { ShaderAnimation } from "@/components/ui/shader-lines";

function ShaderLinesDemo() {
    return (
        <div className="relative flex h-[650px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black">
            <ShaderAnimation />
            <div className="pointer-events-none z-10 text-center space-y-4 max-w-2xl px-4">
                <span className="block text-5xl md:text-7xl leading-none font-semibold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
                    Neural Pathways
                </span>
                <p className="text-blue-200/80 text-lg md:text-xl font-light tracking-wide">
                    Visualizing the flow of latent representations in JEPA
                </p>
            </div>
        </div>
    )
}

export { DemoOne, TextShimmerBasic, TextShimmerColor, ChatInputDemo, GooeyTextDemo, HeroScrollDemo, DisplayCardsDemo, ShaderLinesDemo };
