'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface Clip {
    id: number;
    startTime: number;
    endTime: number;
    duration: number;
    platform: string;
    viralScore?: number;
    hookText?: string;
    thumbnailUrl?: string;
    status: string;
}

interface ClipsGridProps {
    clips?: Clip[];
    onClipSelect?: (clip: Clip) => void;
}

export const ClipsGrid: React.FC<ClipsGridProps> = ({ clips, onClipSelect }) => {
    const sampleClips: Clip[] = clips || [
        {
            id: 1,
            startTime: 45.2,
            endTime: 75.8,
            duration: 30.6,
            platform: 'both',
            viralScore: 92,
            hookText: 'Wait until you see this...',
            status: 'ready',
        },
        {
            id: 2,
            startTime: 120.5,
            endTime: 180.2,
            duration: 59.7,
            platform: 'youtube',
            viralScore: 87,
            hookText: 'This is insane!',
            status: 'ready',
        },
        {
            id: 3,
            startTime: 240.1,
            endTime: 275.3,
            duration: 35.2,
            platform: 'facebook',
            viralScore: 95,
            hookText: 'You won\'t believe this',
            status: 'rendering',
        },
    ];

    const formatTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const getViralScoreColor = (score: number): string => {
        if (score >= 90) return 'text-green-500';
        if (score >= 75) return 'text-yellow-500';
        return 'text-orange-500';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-strong p-6 rounded-2xl"
        >
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Generated Clips</h2>
                <Badge variant="info">{sampleClips.length} clips</Badge>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sampleClips.map((clip, index) => (
                    <motion.div
                        key={clip.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1, duration: 0.4 }}
                        onClick={() => onClipSelect?.(clip)}
                        className="cursor-pointer"
                    >
                        <Card variant="glass" padding="none" className="overflow-hidden hover:scale-105 transition-all duration-300 group">
                            {/* Video preview */}
                            <div className="aspect-[9/16] bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 relative">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Viral score badge */}
                                {clip.viralScore && (
                                    <div className="absolute top-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg">
                                        <p className={`text-sm font-bold ${getViralScoreColor(clip.viralScore)}`}>
                                            🔥 {clip.viralScore}
                                        </p>
                                    </div>
                                )}

                                {/* Status badge */}
                                <div className="absolute top-2 left-2">
                                    <Badge variant={clip.status === 'ready' ? 'success' : 'warning'}>
                                        {clip.status}
                                    </Badge>
                                </div>
                            </div>

                            {/* Clip info */}
                            <div className="p-4">
                                <p className="text-white font-medium mb-2 line-clamp-2">
                                    {clip.hookText || 'Untitled Clip'}
                                </p>

                                <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
                                    <span>{formatTime(clip.startTime)} - {formatTime(clip.endTime)}</span>
                                    <span>{clip.duration.toFixed(1)}s</span>
                                </div>

                                {/* Platform badges */}
                                <div className="flex gap-2 mb-3">
                                    {(clip.platform === 'youtube' || clip.platform === 'both') && (
                                        <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded">
                                            YouTube
                                        </span>
                                    )}
                                    {(clip.platform === 'facebook' || clip.platform === 'both') && (
                                        <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded">
                                            Facebook
                                        </span>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="grid grid-cols-2 gap-2">
                                    <Button size="sm" variant="outline" className="text-xs">
                                        Preview
                                    </Button>
                                    <Button size="sm" variant="primary" className="text-xs">
                                        Post
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {sampleClips.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-400">No clips generated yet. Start by adding a YouTube URL above.</p>
                </div>
            )}
        </motion.div>
    );
};
