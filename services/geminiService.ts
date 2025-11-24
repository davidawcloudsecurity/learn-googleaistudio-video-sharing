import { GoogleGenAI, Type } from "@google/genai";
import { Video } from "../types";

// NOTE: In a real production app, you should never expose API keys on the client side.
// This is for demonstration purposes within the constraints of this environment.
// The key is expected to be in process.env.API_KEY.

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const searchVideosWithAI = async (query: string, availableVideos: Video[]): Promise<string[]> => {
  try {
    const videoDataShort = availableVideos.map(v => ({
      id: v.id,
      title: v.title,
      description: v.description,
      category: v.category
    }));

    const prompt = `
      You are an intelligent video recommendation engine.
      User Query: "${query}"
      
      Below is a list of available videos in JSON format:
      ${JSON.stringify(videoDataShort)}

      Task: Return a JSON array of strings containing ONLY the 'id' of the videos that best match the user's intent.
      Sort them by relevance. If no videos match well, return an empty array.
      Do not explain your reasoning, just return the JSON.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as string[];

  } catch (error) {
    console.error("Gemini Search Error:", error);
    return [];
  }
};