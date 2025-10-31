
import { GoogleGenAI, Type } from "@google/genai";
import type { Answers } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        professionalSummary: {
            type: Type.STRING,
            description: "Un resumen profesional de 2-3 frases, escrito en primera persona, basado en la pasión y objetivos del usuario."
        },
        projectDescription: {
            type: Type.STRING,
            description: "Una descripción mejorada y profesional del proyecto del usuario, de 2-4 frases, destacando el propósito y el impacto."
        }
    },
    required: ['professionalSummary', 'projectDescription']
};


export const generatePortfolioContent = async (answers: Answers): Promise<{ professionalSummary: string; projectDescription: string }> => {
    
    const [projectName, projectDesc] = answers.project.split(';').map(s => s.trim());

    const prompt = `
    Eres un coach profesional para desarrolladores de software y un experto en redacción de currículums.
    Un desarrollador junior ha proporcionado la siguiente información.
    Tu tarea es generar un resumen profesional y una descripción de proyecto pulida para su portafolio.
    El tono debe ser profesional, entusiasta y seguro.

    Información del usuario:
    - Pasión y objetivos: "${answers.passion}"
    - Descripción del proyecto original: "El proyecto se llama '${projectName}'. ${projectDesc}"

    Genera una respuesta en formato JSON que coincida con el schema proporcionado.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });
        
        const text = response.text.trim();
        const parsedJson = JSON.parse(text);

        if (parsedJson.professionalSummary && parsedJson.projectDescription) {
            return parsedJson;
        } else {
            throw new Error("Invalid JSON structure from API");
        }
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate content from Gemini API.");
    }
};
