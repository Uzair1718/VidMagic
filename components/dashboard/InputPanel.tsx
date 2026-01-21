'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

export const InputPanel: React.FC = () => {
    const [youtubeUrl, setYoutubeUrl] = useState('');
    const [instructions, setInstructions] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const validateYoutubeUrl = (url: string): boolean => {
        const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
        return youtubeRegex.test(url);
    };

    const handleGenerate = async () => {
        setError('');

        if (!youtubeUrl) {
            setError('Please enter a YouTube URL');
            return;
        }

        if (!validateYoutubeUrl(youtubeUrl)) {
            setError('Please enter a valid YouTube URL');
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch('/api/youtube-ingest', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ youtubeUrl, instructions }),
            });

            if (!response.ok) {
                throw new Error('Failed to start job');
            }

            const data = await response.json();
            console.log('Job created:', data);

            // TODO: Navigate to job status or update UI
        } catch (err) {
            setError('Failed to process video. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-strong p-6 rounded-2xl"
        >
            <h2 className="text-2xl font-bold text-white mb-6">Create Viral Shorts</h2>

            <div className="space-y-4">
                <Input
                    label="YouTube URL"
                    placeholder="https://youtube.com/watch?v=..."
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                    error={error}
                    helperText="Paste any YouTube video link"
                />

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        Instructions (Optional)
                    </label>
                    <textarea
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-200 min-h-[100px]"
                        placeholder="E.g., Focus on funny moments, target 30-second clips, use energetic style..."
                        value={instructions}
                        onChange={(e) => setInstructions(e.target.value)}
                    />
                    <p className="mt-1 text-sm text-gray-400">
                        Guide the AI on what type of clips to generate
                    </p>
                </div>

                <Button
                    size="lg"
                    variant="primary"
                    className="w-full"
                    onClick={handleGenerate}
                    isLoading={isLoading}
                >
                    {isLoading ? 'Processing...' : 'Generate Shorts'}
                </Button>

                {/* Quick stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                    <div className="text-center">
                        <p className="text-2xl font-bold text-brand-primary">3-8</p>
                        <p className="text-xs text-gray-400">Clips per video</p>
                    </div>
                    <div className="text-center">
                        <p className="text-2xl font-bold text-brand-secondary">~2min</p>
                        <p className="text-xs text-gray-400">Processing time</p>
                    </div>
                    <div className="text-center">
                        <p className="text-2xl font-bold text-brand-accent">9:16</p>
                        <p className="text-xs text-gray-400">Vertical format</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
