'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '../ui/Badge';
import { Progress } from '../ui/Progress';

interface PipelineStep {
    name: string;
    status: 'pending' | 'running' | 'completed' | 'error';
    progress?: number;
    message?: string;
}

interface PipelineVisualizerProps {
    steps?: PipelineStep[];
}

export const PipelineVisualizer: React.FC<PipelineVisualizerProps> = ({ steps }) => {
    const defaultSteps: PipelineStep[] = steps || [
        { name: 'Ingesting', status: 'pending', progress: 0 },
        { name: 'Transcribing', status: 'pending', progress: 0 },
        { name: 'Analyzing', status: 'pending', progress: 0 },
        { name: 'Generating Captions', status: 'pending', progress: 0 },
        { name: 'Rendering', status: 'pending', progress: 0 },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'success';
            case 'running': return 'info';
            case 'error': return 'error';
            default: return 'default';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed': return '✓';
            case 'running': return '⟳';
            case 'error': return '✗';
            default: return '○';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-strong p-6 rounded-2xl"
        >
            <h2 className="text-2xl font-bold text-white mb-6">AI Pipeline</h2>

            <div className="space-y-4">
                {defaultSteps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.4 }}
                        className="relative"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.status === 'completed' ? 'bg-success/20 text-success' :
                                    step.status === 'running' ? 'bg-info/20 text-info animate-pulse' :
                                        step.status === 'error' ? 'bg-error/20 text-error' :
                                            'bg-white/10 text-gray-400'
                                    }`}>
                                    <span className={step.status === 'running' ? 'animate-spin' : ''}>
                                        {getStatusIcon(step.status)}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-white font-medium">{step.name}</p>
                                    {step.message && (
                                        <p className="text-xs text-gray-400">{step.message}</p>
                                    )}
                                </div>
                            </div>
                            <Badge variant={getStatusColor(step.status) as any}>
                                {step.status}
                            </Badge>
                        </div>

                        {step.status === 'running' && step.progress !== undefined && (
                            <Progress value={step.progress} className="mt-2" />
                        )}

                        {/* Connector line */}
                        {index < defaultSteps.length - 1 && (
                            <div className="absolute left-4 top-10 w-px h-6 bg-white/10" />
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Overall progress */}
            <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-400">Overall Progress</p>
                    <p className="text-sm font-medium text-white">
                        {defaultSteps.filter(s => s.status === 'completed').length} / {defaultSteps.length}
                    </p>
                </div>
                <Progress
                    value={(defaultSteps.filter(s => s.status === 'completed').length / defaultSteps.length) * 100}
                    showLabel
                />
            </div>
        </motion.div>
    );
};
