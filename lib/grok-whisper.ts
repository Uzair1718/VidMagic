import Groq from 'groq-sdk';
import fs from 'fs';

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export interface TranscriptSegment {
    id: number;
    start: number;
    end: number;
    text: string;
    words?: Array<{
        word: string;
        start: number;
        end: number;
    }>;
}

export interface TranscriptResult {
    text: string;
    segments: TranscriptSegment[];
    language: string;
    duration: number;
}

/**
 * Transcribe audio file using Grok's Whisper API
 * @param audioFilePath - Path to the audio file (mp3, mp4, wav, etc.)
 * @param options - Transcription options
 * @returns Transcript with segments and word-level timestamps
 */
export async function transcribeAudio(
    audioFilePath: string,
    options?: {
        language?: string;
        prompt?: string;
        temperature?: number;
    }
): Promise<TranscriptResult> {
    try {
        console.log(`[Grok Whisper] Transcribing: ${audioFilePath}`);

        // Create a readable stream from the audio file
        const audioFile = fs.createReadStream(audioFilePath);

        // Call Grok's Whisper API with verbose_json response format for word timestamps
        const transcription = await groq.audio.transcriptions.create({
            file: audioFile,
            model: 'whisper-large-v3',
            response_format: 'verbose_json',
            language: options?.language,
            prompt: options?.prompt,
            temperature: options?.temperature || 0,
        }) as any; // Type assertion needed for verbose_json format

        // Parse the response
        const result: TranscriptResult = {
            text: transcription.text,
            segments: [],
            language: transcription.language || 'en',
            duration: transcription.duration || 0,
        };

        // Process segments if available
        if (transcription.segments) {
            result.segments = transcription.segments.map((segment: any, index: number) => ({
                id: index,
                start: segment.start,
                end: segment.end,
                text: segment.text.trim(),
                words: segment.words?.map((word: any) => ({
                    word: word.word,
                    start: word.start,
                    end: word.end,
                })),
            }));
        }

        console.log(`[Grok Whisper] Transcription complete: ${result.segments.length} segments`);

        return result;
    } catch (error: any) {
        console.error('[Grok Whisper] Transcription error:', error);
        throw new Error(`Transcription failed: ${error.message}`);
    }
}

/**
 * Transcribe audio from URL (downloads first, then transcribes)
 * @param audioUrl - URL to the audio file
 * @param outputPath - Temporary path to save the downloaded audio
 * @param options - Transcription options
 * @returns Transcript with segments
 */
export async function transcribeFromUrl(
    audioUrl: string,
    outputPath: string,
    options?: {
        language?: string;
        prompt?: string;
    }
): Promise<TranscriptResult> {
    try {
        console.log(`[Grok Whisper] Downloading audio from: ${audioUrl}`);

        // Download the audio file
        const response = await fetch(audioUrl);
        if (!response.ok) {
            throw new Error(`Failed to download audio: ${response.statusText}`);
        }

        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Save to temporary file
        fs.writeFileSync(outputPath, buffer);

        console.log(`[Grok Whisper] Audio saved to: ${outputPath}`);

        // Transcribe the downloaded file
        const result = await transcribeAudio(outputPath, options);

        // Clean up temporary file
        try {
            fs.unlinkSync(outputPath);
            console.log(`[Grok Whisper] Cleaned up temporary file`);
        } catch (err) {
            console.warn(`[Grok Whisper] Failed to delete temp file: ${err}`);
        }

        return result;
    } catch (error: any) {
        console.error('[Grok Whisper] URL transcription error:', error);
        throw new Error(`URL transcription failed: ${error.message}`);
    }
}

/**
 * Get word-level timestamps for precise caption synchronization
 * @param segments - Transcript segments with words
 * @returns Flattened array of all words with timestamps
 */
export function extractWordTimestamps(segments: TranscriptSegment[]): Array<{
    word: string;
    start: number;
    end: number;
}> {
    const words: Array<{ word: string; start: number; end: number }> = [];

    for (const segment of segments) {
        if (segment.words) {
            words.push(...segment.words);
        }
    }

    return words;
}

/**
 * Convert transcript to SRT format
 * @param segments - Transcript segments
 * @returns SRT formatted string
 */
export function toSRT(segments: TranscriptSegment[]): string {
    let srt = '';

    segments.forEach((segment, index) => {
        const startTime = formatSRTTime(segment.start);
        const endTime = formatSRTTime(segment.end);

        srt += `${index + 1}\n`;
        srt += `${startTime} --> ${endTime}\n`;
        srt += `${segment.text}\n\n`;
    });

    return srt;
}

function formatSRTTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 1000);

    return `${pad(hours)}:${pad(minutes)}:${pad(secs)},${pad(ms, 3)}`;
}

function pad(num: number, size: number = 2): string {
    return num.toString().padStart(size, '0');
}
