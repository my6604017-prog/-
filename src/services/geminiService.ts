import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface HealingInfo {
  title: string;
  method: string;
  evidence: {
    source: string;
    text: string;
    reference: string;
  }[];
  tips: string[];
}

export async function searchHealing(query: string): Promise<HealingInfo | null> {
  if (!query) return null;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Search for Islamic ways (Quran and Sunnah) to treat or alleviate this pain/illness: "${query}". 
      Respond ONLY in Arabic. Provide exactly one structured healing guide.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "The name of the pain or ailment in Arabic" },
            method: { type: Type.STRING, description: "Total summary of the Islamic treatment steps in Arabic" },
            evidence: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  source: { type: Type.STRING, description: "Quran or Hadith" },
                  text: { type: Type.STRING, description: "The actual Arabic text of the verse or hadith" },
                  reference: { type: Type.STRING, description: "Specific reference like Surah name/verse or Hadith book/number" }
                },
                required: ["source", "text", "reference"]
              }
            },
            tips: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "General Islamic advice related to this ailment (e.g., patience, charity, specific types of food like honey or dates)"
            }
          },
          required: ["title", "method", "evidence", "tips"]
        }
      }
    });

    if (response && response.text) {
      return JSON.parse(response.text.trim());
    }
  } catch (error) {
    console.error("Gemini search error:", error);
  }
  return null;
}
