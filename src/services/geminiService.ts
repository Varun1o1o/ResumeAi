import { GoogleGenAI, Type } from "@google/genai";
import { ResumeAnalysis } from "../types";

// Lazy initialization to avoid issues with missing API key at load time
let aiInstance: GoogleGenAI | null = null;

function getAI() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please check your environment variables.");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

export async function analyzeResume(resumeText: string, targetRole?: string): Promise<ResumeAnalysis> {
  const ai = getAI();
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze the following resume text. 
    ${targetRole ? `Target Job Role: ${targetRole}` : ""}
    
    Provide a detailed analysis in JSON format including:
    1. Section feedback for Skills, Experience, Projects, and Education (score 0-100, feedback, strengths, weaknesses).
    2. Keywords found, missing (relative to target role), and suggestions.
    3. Job match score and feedback (if target role is provided).
    4. Enhancements: Rewrite 3-5 bullet points from the resume to be more impactful using strong action verbs.
    5. 5-7 Mock Interview Questions based on the resume content.
    6. Skill Gap Analysis: Identify 3-5 missing skills for the target role, their importance (0-100), and a learning resource (e.g., "Coursera: Python for Data Science"). Include a valid URL for each resource if possible.
    7. Learning Roadmap: A 4-step learning path to bridge the gap (step name, description, and estimated duration). Include a relevant link for each step.
    8. Additional Resources: Provide 3-5 useful links related to the job description, industry trends, or career advice. Include title, description, and a valid URL.
    
    Resume Text:
    ${resumeText}
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sections: {
              type: Type.OBJECT,
              properties: {
                skills: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.NUMBER },
                    feedback: { type: Type.STRING },
                    strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                    weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ["score", "feedback", "strengths", "weaknesses"],
                },
                experience: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.NUMBER },
                    feedback: { type: Type.STRING },
                    strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                    weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ["score", "feedback", "strengths", "weaknesses"],
                },
                projects: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.NUMBER },
                    feedback: { type: Type.STRING },
                    strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                    weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ["score", "feedback", "strengths", "weaknesses"],
                },
                education: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.NUMBER },
                    feedback: { type: Type.STRING },
                    strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                    weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ["score", "feedback", "strengths", "weaknesses"],
                },
              },
              required: ["skills", "experience", "projects", "education"],
            },
            keywords: {
              type: Type.OBJECT,
              properties: {
                found: { type: Type.ARRAY, items: { type: Type.STRING } },
                missing: { type: Type.ARRAY, items: { type: Type.STRING } },
                suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["found", "missing", "suggestions"],
            },
            jobMatch: {
              type: Type.OBJECT,
              properties: {
                role: { type: Type.STRING },
                score: { type: Type.NUMBER },
                feedback: { type: Type.STRING },
              },
            },
            enhancements: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING },
                  improved: { type: Type.STRING },
                  actionVerbs: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ["original", "improved", "actionVerbs"],
              },
            },
            interviewQuestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            skillGap: {
              type: Type.OBJECT,
              properties: {
                missingSkills: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      importance: { type: Type.NUMBER },
                      resource: { type: Type.STRING },
                      url: { type: Type.STRING },
                    },
                    required: ["name", "importance", "resource"],
                  },
                },
                roadmap: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      step: { type: Type.STRING },
                      description: { type: Type.STRING },
                      duration: { type: Type.STRING },
                      link: { type: Type.STRING },
                    },
                    required: ["step", "description", "duration"],
                  },
                },
              },
              required: ["missingSkills", "roadmap"],
            },
            resources: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  url: { type: Type.STRING },
                  type: { type: Type.STRING, enum: ["job", "course", "article"] },
                },
                required: ["title", "description", "url", "type"],
              },
            },
          },
          required: ["sections", "keywords", "enhancements", "interviewQuestions", "skillGap", "resources"],
        },
      },
    });

    if (!response.text) {
      throw new Error("Empty response from Gemini API");
    }

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
}

export async function enhanceBulletPoint(bulletPoint: string): Promise<string> {
  const ai = getAI();
  const model = "gemini-3-flash-preview";
  const prompt = `Rewrite the following resume bullet point to be more impactful, achievement-oriented, and use strong action verbs. Keep it concise.
  
  Bullet Point: ${bulletPoint}`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Gemini Enhancement Error:", error);
    throw error;
  }
}

export async function getChatResponse(
  message: string, 
  history: { role: 'user' | 'model', parts: { text: string }[] }[], 
  systemInstruction?: string
): Promise<string> {
  const ai = getAI();
  const model = "gemini-3-flash-preview";

  try {
    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction,
      },
      history,
    });

    const response = await chat.sendMessage({ message });
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    throw error;
  }
}
