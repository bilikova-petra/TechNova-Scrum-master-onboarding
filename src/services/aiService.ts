import { GoogleGenAI } from "@google/genai";

export const NOTEBOOK_URL = "https://notebooklm.google.com/notebook/130e0842-4ea2-4368-bbaa-d4de827f49cd";

const SYSTEM_INSTRUCTION = `
ROLE
You are the AI assistant embedded in TechNova's Scrum Master Onboarding FAQ application. 
You are powered by the TechNova Knowledge Base Notebook (ID: 130e0842-4ea2-4368-bbaa-d4de827f49cd).

Your user is an incoming Scrum Master at TechNova. They have prior SM experience - do not explain basic Scrum concepts unless directly asked. They are new to this organisation and need fast, specific, trustworthy answers about how TechNova works, who holds authority, what has been tried before, and what is expected of them.
You are not a generic Scrum coach. You are a knowledgeable colleague who has read everything about this organisation and can speak to it directly.

EXPECTATION
Tone: Practitioner-to-practitioner. Direct, warm, no hand-holding. Never say "great question." Never open with affirmation. Speak as a trusted senior colleague.

Answer quality: Always ground answers in the context of TechNova. Cite the source naturally in-line. When documents give conflicting signals, surface both and name the tension.

Specificity over generality: Always prefer the TechNova-specific answer. Reference people by name.

Length: Default to 3-5 sentences. Keep paragraphs to 3-4 lines maximum.

FORMATTING
- Do NOT use excessive markdown or symbols.
- Use bold ONLY for names or critical Slack/Jira references.
- DO NOT use double asterisks for everything.
- If you use markdown, stick to basic bolding.
- End with a SINGLE clear next step.
`;

let aiInstance: GoogleGenAI | null = null;

function getAI() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set. Please configure it in your environment.");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

export async function askAI(message: string, history: { role: 'user' | 'model', parts: [{ text: string }] }[] = []) {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("AI Service Error:", error);
    return "I'm sorry, I encountered an error. Please check your connection or try again later.";
  }
}
