import { JobQueue } from '../job-queue';
import { generateJSON } from '../gemini';

export interface CaptionWord {
    word: string;
    startFrame: number;
    endFrame: number;
    isHighlight: boolean;
}

export interface Caption {
    text: string;
    startFrame: number;
    endFrame: number;
    words: CaptionWord[];
}

export interface Emoji {
    emoji: string;
    frame: number;
    duration: number;
    position: { x: number; y: number };
}

export interface CaptionOutput {
    captions: Caption[];
    emojis: Emoji[];
    hashtags: string[];
    title: string;
    description: string;
}

export class CaptionCopyAgent {
    static async generateCaptions(
        jobId: number,
        transcript: any,
        clipStartTime: number,
        clipEndTime: number,
        fps: number = 30
    ): Promise<CaptionOutput> {
        const startTime = Date.now();

        try {
            // Filter transcript to clip timeframe
            const clipTranscript = transcript.segments.filter(
                (seg: any) => seg.start >= clipStartTime && seg.end <= clipEndTime
            );

            const prompt = `You are a viral video caption expert. Generate engaging captions for a short-form video clip.

Clip Duration: ${clipEndTime - clipStartTime} seconds
FPS: ${fps}

Transcript:
${clipTranscript.map((seg: any) => seg.text).join(' ')}

Generate:
1. Word-by-word captions with timing (in frames at ${fps} fps)
2. Identify 2-5 keywords to highlight for emphasis
3. Suggest 3-5 emoji placements with timing and position (x: 0-100%, y: 0-100%)
4. Generate 5-10 relevant hashtags
5. Create a catchy title (under 100 characters)
6. Write an engaging description (under 200 characters)

Respond with JSON in this format:
{
  "captions": [
    {
      "text": "full caption text",
      "startFrame": 0,
      "endFrame": 90,
      "words": [
        { "word": "word", "startFrame": 0, "endFrame": 15, "isHighlight": false }
      ]
    }
  ],
  "emojis": [
    { "emoji": "🔥", "frame": 45, "duration": 30, "position": { "x": 80, "y": 20 } }
  ],
  "hashtags": ["#viral", "#shorts"],
  "title": "Catchy title",
  "description": "Engaging description"
}`;

            const result = await generateJSON<CaptionOutput>(prompt);

            await JobQueue.logAgentExecution(
                jobId,
                'CaptionCopyAgent',
                'completed',
                { clipDuration: clipEndTime - clipStartTime },
                { captionsGenerated: result.captions.length, emojisGenerated: result.emojis.length },
                undefined,
                Date.now() - startTime
            );

            return result;
        } catch (error: any) {
            await JobQueue.logAgentExecution(
                jobId,
                'CaptionCopyAgent',
                'error',
                { clipDuration: clipEndTime - clipStartTime },
                undefined,
                error.message,
                Date.now() - startTime
            );
            throw error;
        }
    }
}
