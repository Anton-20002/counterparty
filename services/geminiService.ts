
import { GoogleGenAI } from "@google/genai";
import { Counterparty } from "../types";

export const generateRiskAnalysis = async (counterparty: Counterparty): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analyze the risk level of the following counterparty and provide a professional summary in Russian.
    Include potential red flags, financial health estimation, and recommended next steps for collaboration.
    
    Counterparty Details:
    Name: ${counterparty.name}
    INN: ${counterparty.inn}
    Industry: ${counterparty.industry}
    Status: ${counterparty.status}
    Current Balance: ${counterparty.balance} RUB
    Risk Level: ${counterparty.riskLevel}
    Financial Score: ${counterparty.financialScore}/100
    Tags: ${counterparty.tags.join(', ')}
    
    Format the response as a markdown report with sections: "Общий анализ", "Ключевые риски", "Рекомендации".
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
      }
    });

    return response.text || "Не удалось получить анализ от ИИ.";
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return "Произошла ошибка при генерации анализа рисков.";
  }
};
