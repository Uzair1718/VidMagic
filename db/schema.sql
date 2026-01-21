-- MagVid Database Schema
-- PostgreSQL (Neon compatible)

-- Jobs table: tracks video processing jobs
CREATE TABLE IF NOT EXISTS jobs (
    id SERIAL PRIMARY KEY,
    youtube_url TEXT NOT NULL,
    youtube_video_id TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    instructions TEXT,
    error_message TEXT,
    video_title TEXT,
    video_duration INTEGER,
    thumbnail_url TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Clips table: stores generated short-form clips
CREATE TABLE IF NOT EXISTS clips (
    id SERIAL PRIMARY KEY,
    job_id INTEGER REFERENCES jobs(id) ON DELETE CASCADE,
    start_time FLOAT NOT NULL,
    end_time FLOAT NOT NULL,
    duration FLOAT NOT NULL,
    platform TEXT NOT NULL CHECK (platform IN ('youtube', 'facebook', 'both')),
    caption_style JSONB DEFAULT '{}',
    emoji_style JSONB DEFAULT '{}',
    visual_config JSONB DEFAULT '{}',
    render_url TEXT,
    thumbnail_url TEXT,
    status TEXT DEFAULT 'pending',
    viral_score FLOAT,
    hook_text TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- OAuth tokens table: stores platform authentication tokens
CREATE TABLE IF NOT EXISTS oauth_tokens (
    id SERIAL PRIMARY KEY,
    user_id TEXT,
    platform TEXT NOT NULL CHECK (platform IN ('youtube', 'facebook')),
    access_token TEXT NOT NULL,
    refresh_token TEXT,
    expires_at TIMESTAMP,
    scope TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, platform)
);

-- Agent logs table: tracks AI agent execution
CREATE TABLE IF NOT EXISTS agent_logs (
    id SERIAL PRIMARY KEY,
    job_id INTEGER REFERENCES jobs(id) ON DELETE CASCADE,
    agent_name TEXT NOT NULL,
    status TEXT NOT NULL,
    input_data JSONB,
    output_data JSONB,
    error_message TEXT,
    execution_time_ms INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Transcripts table: stores video transcriptions
CREATE TABLE IF NOT EXISTS transcripts (
    id SERIAL PRIMARY KEY,
    job_id INTEGER REFERENCES jobs(id) ON DELETE CASCADE,
    full_text TEXT NOT NULL,
    segments JSONB NOT NULL,
    language TEXT DEFAULT 'en',
    created_at TIMESTAMP DEFAULT NOW()
);

-- Published clips table: tracks clips posted to platforms
CREATE TABLE IF NOT EXISTS published_clips (
    id SERIAL PRIMARY KEY,
    clip_id INTEGER REFERENCES clips(id) ON DELETE CASCADE,
    platform TEXT NOT NULL,
    platform_video_id TEXT,
    platform_url TEXT,
    title TEXT,
    description TEXT,
    hashtags TEXT[],
    scheduled_at TIMESTAMP,
    published_at TIMESTAMP,
    status TEXT DEFAULT 'pending',
    error_message TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status);
CREATE INDEX IF NOT EXISTS idx_jobs_created_at ON jobs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_clips_job_id ON clips(job_id);
CREATE INDEX IF NOT EXISTS idx_clips_status ON clips(status);
CREATE INDEX IF NOT EXISTS idx_agent_logs_job_id ON agent_logs(job_id);
CREATE INDEX IF NOT EXISTS idx_oauth_tokens_platform ON oauth_tokens(platform);
CREATE INDEX IF NOT EXISTS idx_published_clips_clip_id ON published_clips(clip_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers for updated_at
CREATE TRIGGER update_jobs_updated_at BEFORE UPDATE ON jobs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_oauth_tokens_updated_at BEFORE UPDATE ON oauth_tokens
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
