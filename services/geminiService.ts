
import { GoogleGenAI, Type } from "@google/genai";
import { Activity, GeneratedScript } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const ai = process.env.API_KEY ? new GoogleGenAI({ apiKey: process.env.API_KEY }) : null;

export interface ConversionPrediction {
    probability: number;
    explanation: string;
}

const predictionSchema = {
    type: Type.OBJECT,
    properties: {
        probability: {
            type: Type.NUMBER,
            description: 'A number between 0 and 100 representing the percentage chance of conversion.',
        },
        explanation: {
            type: Type.STRING,
            description: 'A brief, one-sentence explanation for the predicted probability.',
        },
    },
    required: ['probability', 'explanation'],
};

const scriptSchema = {
    type: Type.OBJECT,
    properties: {
        title: {
            type: Type.STRING,
            description: 'A concise, compelling title for the sales script.',
        },
        content: {
            type: Type.STRING,
            description: 'The full text of the sales script, with clear sections like "Opener", "Key Questions", "Value Proposition", and "Call to Action". Use markdown for formatting if needed.',
        },
    },
    required: ['title', 'content'],
};


export const predictConversionChance = async (activity: Activity): Promise<ConversionPrediction | null> => {
    if (!ai) {
        console.log("Gemini API not initialized. Skipping prediction.");
        // Return a mock response if API key is not available
        return {
            probability: Math.floor(Math.random() * 31) + 50, // 50-80%
            explanation: "Mock prediction due to missing API key."
        };
    }

    const prompt = `
        Analyze the following sales activity data and predict the probability of this specific activity leading to a sale conversion.
        Consider factors like activity type (e.g., 'Prospecção' is early funnel, 'Conversão' is late funnel), time of day, and performance metrics vs. goals.
        A "Contato com Leads Quentes" with many contacts and appointments made should have a higher probability than an early planning session.

        Activity Data:
        - Name: ${activity.nome}
        - Category: ${activity.categoria}
        - Start Time: ${activity.horario_inicio}
        - Leads Contacted: ${activity.leads_contatados} (Goal: ${activity.meta_leads})
        - Appointments Made: ${activity.agendamentos_feitos}
        - Visits Conducted: ${activity.visitas_realizadas} (Goal: ${activity.meta_visitas})

        Return your prediction as a JSON object with the probability (0-100) and a brief one-sentence explanation.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: predictionSchema,
                temperature: 0.5,
            },
        });
        
        // FIX: The `GenerateContentResponse` object has a `text` property that directly provides the string output.
        const jsonText = response.text;
        const prediction = JSON.parse(jsonText) as ConversionPrediction;

        // Basic validation
        if (typeof prediction.probability !== 'number' || typeof prediction.explanation !== 'string') {
             throw new Error("Invalid JSON structure from Gemini.");
        }

        prediction.probability = Math.round(prediction.probability);

        return prediction;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return {
            probability: 0,
            explanation: "An error occurred while getting AI prediction."
        };
    }
};

export const generateSaleScript = async (topic: string, audience: string, type: string): Promise<GeneratedScript | null> => {
     if (!ai) {
        console.log("Gemini API not initialized. Skipping generation.");
        return {
            title: "Mock AI-Generated Script",
            content: "This is a sample script because the Gemini API is not configured. It would normally contain an opener, key questions, a value proposition, and a call to action based on your inputs."
        };
    }

    const prompt = `
        Generate a professional and effective sales script based on the following criteria:
        - Topic/Product: ${topic}
        - Target Audience: ${audience}
        - Script Type: ${type}. This should influence the tone and focus. For 'Pain Point', focus on solving a problem. For 'Gain/Benefit', focus on positive outcomes. For 'General', be balanced.
        
        The script should be structured, persuasive, and practical for a salesperson to use.
        Return the result as a single, well-formed JSON object.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: scriptSchema,
                temperature: 0.7,
            },
        });

        // FIX: The `GenerateContentResponse` object has a `text` property that directly provides the string output.
        const jsonText = response.text;
        const script = JSON.parse(jsonText) as GeneratedScript;

        if (typeof script.title !== 'string' || typeof script.content !== 'string') {
             throw new Error("Invalid JSON structure from Gemini for script generation.");
        }

        return script;
    } catch (error) {
        console.error("Error calling Gemini API for script generation:", error);
        return {
            title: "Error Generating Script",
            content: "An error occurred while contacting the AI. Please check the console for more details."
        };
    }
};
