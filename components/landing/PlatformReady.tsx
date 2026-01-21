'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export const PlatformReady: React.FC = () => {
    const platforms = [
        {
            name: 'YouTube Shorts',
            icon: '📺',
            color: 'from-red-500 to-red-600',
            features: ['Auto-upload', 'Hashtag generation', 'Thumbnail optimization'],
        },
        {
            name: 'Facebook Reels',
            icon: '📱',
            color: 'from-blue-500 to-blue-600',
            features: ['Direct posting', 'Caption formatting', 'Scheduling'],
        },
    ];

    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-primary/5 to-transparent" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-display-md font-display font-bold mb-4">
                        Publish to <span className="gradient-text">Every Platform</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        One-click publishing to all major short-form video platforms
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {platforms.map((platform, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="relative group"
                        >
                            <div className="glass-strong p-8 rounded-2xl h-full hover:scale-105 transition-all duration-300">
                                {/* Platform icon */}
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${platform.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-glow`}>
                                    <span className="text-4xl">{platform.icon}</span>
                                </div>

                                {/* Platform name */}
                                <h3 className="text-2xl font-bold text-white mb-4">
                                    {platform.name}
                                </h3>

                                {/* Features list */}
                                <ul className="space-y-3">
                                    {platform.features.map((feature, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                                            className="flex items-center gap-3 text-gray-300"
                                        >
                                            <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            {feature}
                                        </motion.li>
                                    ))}
                                </ul>

                                {/* Connected badge */}
                                <div className="mt-6 pt-6 border-t border-white/10">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                        <span className="text-sm text-gray-400">OAuth Connected</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="mt-20 relative max-w-5xl mx-auto rounded-3xl overflow-hidden glass-strong border border-brand-primary/20 aspect-[21/9] group"
                >
                    <Image
                        src="/viral_results_chart_mockup_1768991108051.png"
                        alt="Viral Growth Metrics"
                        fill
                        className="object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                    />
                    <div className="absolute inset-0 flex items-center justify-center p-8 bg-gradient-to-r from-brand-darker/80 via-transparent to-brand-darker/80">
                        <div className="text-center">
                            <h3 className="text-4xl font-display font-bold text-white mb-4">
                                Experience <span className="gradient-text">Exponential Growth</span>
                            </h3>
                            <p className="text-xl text-gray-300 max-w-xl mx-auto">
                                Our users see an average of 300% increase in engagement within the first 30 days of using MagVid's AI optimization.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Additional info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="mt-12 text-center"
                >
                    <p className="text-gray-400">
                        More platforms coming soon: TikTok, Instagram Reels, LinkedIn Video
                    </p>
                </motion.div>
            </div>
        </section>
    );
};
