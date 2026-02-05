
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

/**
 * Uses Gemini to provide smart product search and recommendations based on user query
 */
export const getAISearchResults = async (query: string, products: Product[]) => {
  try {
    const productContext = products.map(p => `${p.name} (Category: ${p.category}, Price: $${p.price})`).join(', ');
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an AI shopping assistant for Shopy. 
      Given the user query: "${query}" 
      And our product list: [${productContext}]
      
      Recommend the top 3 most relevant product IDs from the list. 
      If no products match, suggest 0.
      Also provide a short helpful message explaining why these were picked.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            explanation: {
              type: Type.STRING
            }
          },
          required: ["recommendedIds", "explanation"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Search Error:", error);
    return { recommendedIds: [], explanation: "I'm having trouble searching right now." };
  }
};

/**
 * Summarizes product reviews using AI
 */
export const getReviewSummary = async (productName: string, reviews: any[]) => {
  try {
    const reviewTexts = reviews.map(r => r.comment).join(' | ');
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Summarize these user reviews for the product "${productName}" into a concise 2-sentence sentiment overview for the Shopy storefront: ${reviewTexts}`,
    });
    return response.text;
  } catch (error) {
    return "Summary unavailable.";
  }
};
