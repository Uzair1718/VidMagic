'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const HowItWorks: React.FC = () => {
    const steps = [
        {
            number: '01',
            title: 'Paste YouTube URL',
            description: 'Simply paste any YouTube video link. MagVid handles the rest.',
            icon: '🔗',
        },
        {
            number: '02',
            title: 'AI Analyzes Content',
            description: 'Our AI agents detect viral moments, hooks, and optimal clip points.',
            icon: '🤖',
        },
        {
            number: '03',
            title: 'Generate Captions & Effects',
            description: 'Animated captions, emojis, zoom effects, and highlights are added automatically.',
            icon: '✨',
        },
        {
            number: '04',
            title: 'Publish or Export',
            description: 'Post directly to YouTube Shorts & Facebook Reels, or download MP4.',
            icon: '🚀',
        },
    ];

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-display-md font-display font-bold mb-4">
                        How <span className="gradient-text">MagVid</span> Works
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        From YouTube link to viral shorts in minutes. Fully autonomous, zero manual editing.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="relative"
                        >
                            <div className="glass-strong p-6 rounded-2xl h-full hover:scale-105 transition-transform duration-300">
                                {/* Step number */}
                                <div className="text-6xl font-bold gradient-text opacity-20 mb-4">
                                    {step.number}
                                </div>

                                {/* Icon */}
                                <div className="text-5xl mb-4">{step.icon}</div>

                                {/* Content */}
                                <h3 className="text-xl font-semibold text-white mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>

                            {/* Connector line (not on last item) */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-brand-primary to-transparent" />
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Timeline visualization */}
                <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-16 relative"
                >
                    <div className="h-1 bg-gradient-to-r from-brand-primary via-brand-accent to-brand-secondary rounded-full" />
                    <div className="absolute inset-0 flex justify-between items-center px-4">
                        {steps.map((_, index) => (
                            <motion.div
                                key={index}
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.7 + index * 0.1, duration: 0.3 }}
                                className="w-4 h-4 rounded-full bg-white shadow-glow"
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
