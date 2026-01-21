import { query } from './db';

export interface Job {
    id: number;
    youtube_url: string;
    status: string;
    instructions?: string;
    error_message?: string;
    created_at: Date;
    updated_at: Date;
}

export class JobQueue {
    static async createJob(youtubeUrl: string, instructions?: string): Promise<Job> {
        const result = await query(
            'INSERT INTO jobs (youtube_url, status, instructions) VALUES ($1, $2, $3) RETURNING *',
            [youtubeUrl, 'pending', instructions]
        );
        return result.rows[0];
    }

    static async getJob(jobId: number): Promise<Job | null> {
        const result = await query('SELECT * FROM jobs WHERE id = $1', [jobId]);
        return result.rows[0] || null;
    }

    static async updateJobStatus(
        jobId: number,
        status: string,
        errorMessage?: string
    ): Promise<void> {
        await query(
            'UPDATE jobs SET status = $1, error_message = $2, updated_at = NOW() WHERE id = $3',
            [status, errorMessage, jobId]
        );
    }

    static async getPendingJobs(): Promise<Job[]> {
        const result = await query(
            'SELECT * FROM jobs WHERE status = $1 ORDER BY created_at ASC LIMIT 10',
            ['pending']
        );
        return result.rows;
    }

    static async logAgentExecution(
        jobId: number,
        agentName: string,
        status: string,
        inputData?: any,
        outputData?: any,
        errorMessage?: string,
        executionTimeMs?: number
    ): Promise<void> {
        await query(
            `INSERT INTO agent_logs (job_id, agent_name, status, input_data, output_data, error_message, execution_time_ms)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [
                jobId,
                agentName,
                status,
                inputData ? JSON.stringify(inputData) : null,
                outputData ? JSON.stringify(outputData) : null,
                errorMessage,
                executionTimeMs,
            ]
        );
    }
}
