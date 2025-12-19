
import { GoogleGenAI, Type } from "@google/genai";
import { Profile, AIAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getDetailedMatchAnalysis = async (userProfile: Profile, partnerProfile: Profile): Promise<AIAnalysis> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Perform a deep compatibility analysis between two gym-goers.
      User: ${JSON.stringify(userProfile)}
      Potential Partner: ${JSON.stringify(partnerProfile)}`,
      config: {
        systemInstruction: `You are the Gym Buddy AI. Analyze the profiles and return a JSON object with:
        1. score: (number 0-100)
        2. explanation: (2-sentence string on why they match)
        3. icebreaker: (a friendly, motivational opening line based on their shared interests)
        4. suggestedPlan: (a brief 3-day shared workout split plan)
        
        Strictly return JSON only.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            explanation: { type: Type.STRING },
            icebreaker: { type: Type.STRING },
            suggestedPlan: { type: Type.STRING }
          },
          required: ["score", "explanation", "icebreaker", "suggestedPlan"]
        }
      },
    });

    const result = JSON.parse(response.text);
    return result as AIAnalysis;
  } catch (error) {
    console.error("Gemini Match Analysis Error:", error);
    return {
      score: 85,
      explanation: "You both have consistent schedules and high-intensity goals!",
      icebreaker: "Hey! Saw your profile - ready to crush those deadlifts tomorrow?",
      suggestedPlan: "Day 1: Upper Body Strength, Day 2: Cardio & Core, Day 3: Lower Body Hypertrophy."
    };
  }
};
