import { JobQueue } from '../job-queue';
import { generateJSON } from '../gemini';

export interface ViralMoment {
    startTime: number;
    endTime: number;
    score: number;
    reason: string;
    hookText: string;
    emotionalTrigger: string;
}

export class ContentIntelligenceAgent {
    static async analyzeContent(
        jobId: number,
        transcript: string,
        videoMetadata: any
    ): Promise<ViralMoment[]> {
        const startTime = Date.now();

        try {
            const prompt = `You are a viral content expert analyzing a video transcript to identify the most engaging moments for short-form content.

Video Title: ${videoMetadata.title}
Duration: ${videoMetadata.duration} seconds

Transcript:
${transcript}

Analyze this transcript and identify 3-8 viral moments that would make great short-form clips (30-60 seconds each).

For each moment, provide:
1. startTime: Start time in seconds
2. endTime: End time in seconds
3. score: Viral potential score (0-100)
4. reason: Why this moment is viral
5. hookText: Catchy hook text for the clip
6. emotionalTrigger: The emotional trigger (curiosity, surprise, humor, inspiration, etc.)

Respond with a JSON array of viral moments.`;

            const viralMoments = await generateJSON<ViralMoment[]>(prompt);

            // Log successful execution
            await JobQueue.logAgentExecution(
                jobId,
                'ContentIntelligenceAgent',
                'completed',
                { transcript: transcript.substring(0, 200) },
                { momentsFound: viralMoments.length },
                undefined,
                Date.now() - startTime
            );

            return viralMoments;
        } catch (error: any) {
            await JobQueue.logAgentExecution(
                jobId,
                'ContentIntelligenceAgent',
                'error',
                { transcript: transcript.substring(0, 200) },
                undefined,
                error.message,
                Date.now() - startTime
            );
            throw error;
        }
    }
}
