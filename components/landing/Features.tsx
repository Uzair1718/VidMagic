'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import Image from 'next/image';

export const Features: React.FC = () => {
    const features = [
        {
            icon: '🎯',
            title: 'Auto Clip Detection',
            description: 'AI identifies the most viral moments in your videos automatically',
            gradient: 'from-blue-500 to-cyan-500',
        },
        {
            icon: '💬',
            title: 'Animated Captions',
            description: 'Word-accurate captions with smooth animations and keyword highlights',
            gradient: 'from-purple-500 to-pink-500',
        },
        {
            icon: '😄',
            title: 'Emoji Highlights',
            description: 'Smart emoji pop-ins that emphasize key moments and emotions',
            gradient: 'from-yellow-500 to-orange-500',
        },
        {
            icon: '🔍',
            title: 'Smart Auto-Zoom',
            description: 'Dynamic zoom effects that keep viewers engaged throughout',
            gradient: 'from-green-500 to-emerald-500',
        },
        {
            icon: '🎨',
            title: 'Visual Polish',
            description: 'Background blur, color grading, and professional transitions',
            gradient: 'from-red-500 to-rose-500',
        },
        {
            icon: '📱',
            title: 'One-Click Posting',
            description: 'Publish directly to YouTube Shorts and Facebook Reels',
            gradient: 'from-indigo-500 to-purple-500',
        },
        {
            icon: '⚡',
            title: 'Lightning Fast',
            description: 'Generate multiple shorts in minutes, not hours',
            gradient: 'from-cyan-500 to-blue-500',
        },
        {
            icon: '🎯',
            title: 'Platform Optimized',
            description: 'Automatically formatted for each platform\'s requirements',
            gradient: 'from-pink-500 to-purple-500',
        },
    ];

    return (
        <section className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-display-md font-display font-bold mb-4">
                        Powerful Features, <span className="gradient-text">Zero Effort</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Everything you need to create viral shorts, powered by cutting-edge AI
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.5 }}
                        >
                            <Card variant="glass" className="h-full hover:scale-105 transition-all duration-300 group cursor-pointer">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <span className="text-2xl">{feature.icon}</span>
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Feature highlight banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="mt-16"
                >
                    <div className="glass-strong p-8 rounded-2xl border-2 border-brand-primary/30 overflow-hidden">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h3 className="text-3xl font-bold text-white mb-4">
                                    🚀 Powered by Veo 3 & Next-Gen AI
                                </h3>
                                <p className="text-gray-300 text-lg mb-6">
                                    MagVid leverages Google's Veo 3 technology for cinematic caption rendering
                                    and high-fidelity visual effects. Our orchestrator manages 9 specialized
                                    AI agents to ensure your content is always viral-ready.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {['Orchestrator', 'Transcription', 'Content AI', 'Caption AI', 'Visual AI', 'Rendering', 'SEO Agent', 'Thumbnails'].map((agent, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, scale: 0 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.8 + i * 0.05, duration: 0.3 }}
                                            className="px-3 py-1 bg-brand-primary/20 border border-brand-primary/30 rounded-full text-xs text-brand-primary font-medium whitespace-nowrap"
                                        >
                                            {agent}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                            <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 shadow-glow">
                                <Image
                                    src="/ai_processing_dashboard_1768991073804.png"
                                    alt="AI Processing Dashboard"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-transparent pointer-events-none" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
