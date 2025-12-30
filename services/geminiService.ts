
import { GoogleGenAI } from "@google/genai";

// Analyze sign language gesture using multimodal input
export const analyzeSignLanguageGesture = async (base64Image: string): Promise<string> => {
  try {
    // Create a new instance right before making an API call to ensure it uses the latest key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { text: "Analyze this image of a hand gesture. If it matches a Sign Language (ASL) letter or common word, return ONLY the letter or word. If you are unsure, return 'Unrecognized'. Keep the output extremely brief (1-2 words)." },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image.split(',')[1] // Strip prefix
            }
          }
        ]
      },
      config: {
        temperature: 0.1,
        topP: 0.1,
      }
    });

    // Access the text property directly (it's a property, not a method)
    return response.text?.trim() || "Error processing image";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Rethrow to allow component-level handling of specific error statuses
    throw error;
  }
};
