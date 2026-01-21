import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export const gemini = genAI.getGenerativeModel({ model: 'gemini-pro' });

export async function generateText(prompt: string): Promise<string> {
    try {
        const result = await gemini.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('Gemini API error:', error);
        throw new Error('Failed to generate text with Gemini');
    }
}

export async function generateJSON<T>(prompt: string): Promise<T> {
    try {
        const result = await gemini.generateContent(prompt + '\n\nRespond with valid JSON only.');
        const response = await result.response;
        const text = response.text();

        // Extract JSON from markdown code blocks if present
        const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```\n([\s\S]*?)\n```/);
        const jsonText = jsonMatch ? jsonMatch[1] : text;

        return JSON.parse(jsonText);
    } catch (error) {
        console.error('Gemini JSON parsing error:', error);
        throw new Error('Failed to generate JSON with Gemini');
    }
}
