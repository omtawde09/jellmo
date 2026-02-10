import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "AIzaSyA3Tm9fHQPaY8HFY_pkoQPAIxixETOMEHs";

if (!apiKey) {
    console.error("VITE_GEMINI_API_KEY is not set in environment variables.");
} else {
    // console.log("Gemini API Key loaded:", apiKey.substring(0, 5) + "...");
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export async function chatWithGemini(prompt: string, imageBase64?: string) {
    try {
        let content: any = [prompt];
        if (imageBase64) {
            content = [
                prompt,
                {
                    inlineData: {
                        data: imageBase64,
                        mimeType: "image/jpeg",
                    },
                },
            ];
        }
        const result = await model.generateContent(content);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Error chatting with Gemini:", error);
        return "I'm sorry, I encountered an error while processing your request.";
    }
}
