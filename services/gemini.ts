
import { GoogleGenAI, Type } from "@google/genai";
import { Clip, ClipStatus } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const detectSignals = async (
  frames: string[], 
  assetName: string, 
  duration: number,
  assetId: string
): Promise<Partial<Clip>[]> => {
  const model = "gemini-3-flash-preview";
  
  const frameParts = frames.map(base64 => ({
    inlineData: {
      data: base64.split(',')[1],
      mimeType: "image/jpeg"
    }
  }));

  const prompt = `
    Analyze this professional long-form content: "${assetName}" (Length: ${Math.floor(duration)}s).
    Act as a senior retention strategist for UGC creators. 
    Detect high-value signal peaks based on visual energy, speaker framing, and logical hooks.
    
    CRITICAL: For every clip, you MUST provide a "logic" string explaining the signal detected (e.g., "High Emotional Peak detected at 00:45", "Contrarian hook identified in frame 4").
    
    For each candidate, suggest one or more target platforms (TIKTOK, REELS, SHORTS) that best suit the content style and length.
    
    Output 3-5 candidates between 15-59 seconds.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: { parts: [...frameParts, { text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              startTime: { type: Type.NUMBER },
              endTime: { type: Type.NUMBER },
              title: { type: Type.STRING },
              logic: { type: Type.STRING },
              confidence: { type: Type.NUMBER },
              targetPlatforms: { 
                type: Type.ARRAY, 
                items: { 
                  type: Type.STRING, 
                  enum: ["TIKTOK", "REELS", "SHORTS"] 
                } 
              }
            },
            required: ["startTime", "endTime", "title", "logic", "confidence", "targetPlatforms"]
          }
        }
      }
    });

    const result = JSON.parse(response.text || "[]");
    return result.map((item: any, idx: number) => ({
      ...item,
      id: `clip_${assetId}_${idx}`,
      parentId: assetId,
      status: ClipStatus.SUGGESTED
    }));
  } catch (error) {
    console.error("Distribution Engine Failure:", error);
    throw error;
  }
};
