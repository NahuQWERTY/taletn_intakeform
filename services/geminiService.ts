
import { GoogleGenAI, Type } from "@google/genai";
import { TalentFormData } from "../types";

export const analyzeProfile = async (data: TalentFormData): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analyze the following talent profile and provide a concise, professional 3-sentence summary of their strengths and potential fit for a high-growth tech company.
    
    Name: ${data.fullName}
    Role: ${data.primaryRole}
    Experience: ${data.yearsExperience}
    Languages: ${data.languages.join(', ')} ${data.otherLanguage}
    Frameworks: ${data.frameworks.join(', ')} ${data.otherFramework}
    Problem Solving: ${data.problemSolvingRating}/5
    Communication: ${data.communicationRating}/5
    Notes: ${data.additionalNotes}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a senior technical recruiter. Provide professional, encouraging feedback."
      }
    });
    
    return response.text || "Thank you for your submission. Our team will review your profile shortly.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Thank you for your application! Your profile has been received and added to our talent pool.";
  }
};
