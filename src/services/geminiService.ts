import { GoogleGenAI } from "@google/genai";
import { WorkoutSession } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateWorkoutSummary(session: WorkoutSession) {
  const prompt = `
    As an AI Fitness Assistant, analyze this workout session and provide a summary report and recommendations.
    
    User Profile:
    - Name: ${session.userProfile.fullName}
    - Age: ${session.userProfile.age}
    - Fitness Level: ${session.userProfile.fitnessLevel}
    
    Workout Stats:
    ${session.stats.map(s => `- ${s.exerciseType}: ${s.reps} reps, ${s.accuracy}% accuracy`).join('\n')}
    
    Please provide:
    1. A summary of the performance.
    2. Posture correction tips based on the accuracy.
    3. 3 recommended exercises for the next session suitable for their ${session.userProfile.fitnessLevel} level.
    
    Format the response as JSON with keys: "summary", "tips" (array), "recommendations" (array of objects with "name" and "reason").
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Error generating summary:", error);
    return null;
  }
}
