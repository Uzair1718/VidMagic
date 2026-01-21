'use client';

import React from 'react';
import { InputPanel } from '../../components/dashboard/InputPanel';
import { PipelineVisualizer } from '../../components/dashboard/PipelineVisualizer';
import { ClipsGrid } from '../../components/dashboard/ClipsGrid';

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-brand-darker">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-display font-bold text-white mb-2">
                        Dashboard
                    </h1>
                    <p className="text-gray-400">
                        Transform your YouTube videos into viral shorts with AI
                    </p>
                </div>

                {/* Main grid */}
                <div className="grid lg:grid-cols-3 gap-6 mb-6">
                    {/* Left column: Input */}
                    <div className="lg:col-span-1">
                        <InputPanel />
                    </div>

                    {/* Right column: Pipeline */}
                    <div className="lg:col-span-2">
                        <PipelineVisualizer />
                    </div>
                </div>

                {/* Clips grid */}
                <ClipsGrid />
            </div>
        </div>
    );
}
