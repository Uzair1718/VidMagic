import { JobQueue } from '../job-queue';
import { transcribeAudio, transcribeFromUrl, TranscriptResult } from '../grok-whisper';
import path from 'path';
import os from 'os';

export class TranscriptionAgent {
    /**
     * Transcribe video audio using Grok's Whisper API
     * @param jobId - Job ID for logging
     * @param audioPath - Path to audio file or URL
     * @param isUrl - Whether audioPath is a URL
     * @returns Transcript with word-level timestamps
     */
    static async transcribe(
        jobId: number,
        audioPath: string,
        isUrl: boolean = false
    ): Promise<TranscriptResult> {
        const startTime = Date.now();

        try {
            console.log(`[TranscriptionAgent] Starting transcription for job ${jobId}`);

            let transcript: TranscriptResult;

            if (isUrl) {
                // Download and transcribe from URL
                const tempPath = path.join(os.tmpdir(), `audio_${jobId}_${Date.now()}.mp3`);
                transcript = await transcribeFromUrl(audioPath, tempPath, {
                    language: 'en', // Auto-detect or specify language
                    prompt: 'This is a video transcript. Include punctuation and proper capitalization.',
                });
            } else {
                // Transcribe from local file
                transcript = await transcribeAudio(audioPath, {
                    language: 'en',
                    prompt: 'This is a video transcript. Include punctuation and proper capitalization.',
                });
            }

            // Store transcript in database
            await this.saveTranscript(jobId, transcript);

            // Log successful execution
            await JobQueue.logAgentExecution(
                jobId,
                'TranscriptionAgent',
                'completed',
                { audioPath, isUrl },
                {
                    segmentCount: transcript.segments.length,
                    duration: transcript.duration,
                    language: transcript.language,
                    wordCount: transcript.text.split(' ').length,
                },
                undefined,
                Date.now() - startTime
            );

            console.log(`[TranscriptionAgent] Transcription complete: ${transcript.segments.length} segments, ${transcript.duration}s`);

            return transcript;
        } catch (error: any) {
            console.error(`[TranscriptionAgent] Transcription failed:`, error);

            await JobQueue.logAgentExecution(
                jobId,
                'TranscriptionAgent',
                'error',
                { audioPath, isUrl },
                undefined,
                error.message,
                Date.now() - startTime
            );

            throw error;
        }
    }

    /**
     * Save transcript to database
     */
    private static async saveTranscript(
        jobId: number,
        transcript: TranscriptResult
    ): Promise<void> {
        const { query } = await import('../db');

        await query(
            `INSERT INTO transcripts (job_id, full_text, segments, language)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (job_id) DO UPDATE
       SET full_text = $2, segments = $3, language = $4`,
            [
                jobId,
                transcript.text,
                JSON.stringify(transcript.segments),
                transcript.language,
            ]
        );
    }

    /**
     * Get transcript from database
     */
    static async getTranscript(jobId: number): Promise<TranscriptResult | null> {
        const { query } = await import('../db');

        const result = await query(
            'SELECT full_text, segments, language FROM transcripts WHERE job_id = $1',
            [jobId]
        );

        if (result.rows.length === 0) {
            return null;
        }

        const row = result.rows[0];
        return {
            text: row.full_text,
            segments: JSON.parse(row.segments),
            language: row.language,
            duration: 0, // Calculate from segments if needed
        };
    }
}
