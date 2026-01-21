'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import Image from 'next/image';
import Link from 'next/link';

export const Hero: React.FC = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 via-brand-darker to-brand-secondary/20" />

            {/* Animated orbs */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/30 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
            <motion.div
                className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-secondary/30 rounded-full blur-3xl"
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.5, 0.3, 0.5],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Text content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="inline-block mb-6"
                        >
                            <span className="px-4 py-2 bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20 border border-brand-primary/30 rounded-full text-sm font-medium text-brand-primary">
                                ✨ AI-Powered Video Magic
                            </span>
                        </motion.div>

                        <h1 className="text-display-lg font-display font-bold mb-6 leading-tight">
                            Turn Long Videos Into{' '}
                            <span className="gradient-text">Viral Shorts</span>
                        </h1>

                        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                            MagVid is an autonomous AI agent that transforms long videos into high-impact shorts.
                            Powered by the latest video generation models like <span className="text-brand-primary font-semibold">Veo 3</span>,
                            our tool detects viral clips, generates cinematic captions, and optimizes for maximum engagement.
                            <span className="text-white font-semibold"> Fully autonomous. No manual editing.</span>
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/dashboard">
                                <Button size="xl" variant="primary" className="group">
                                    Generate Shorts
                                    <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </Button>
                            </Link>
                            <Button size="xl" variant="outline">
                                See How It Works
                            </Button>
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1, duration: 0.8 }}
                            className="mt-12 flex items-center gap-8"
                        >
                            <div>
                                <p className="text-3xl font-bold text-white">10K+</p>
                                <p className="text-sm text-gray-400">Shorts Generated</p>
                            </div>
                            <div className="h-12 w-px bg-white/20" />
                            <div>
                                <p className="text-3xl font-bold text-white">98%</p>
                                <p className="text-sm text-gray-400">Viral Rate</p>
                            </div>
                            <div className="h-12 w-px bg-white/20" />
                            <div>
                                <p className="text-3xl font-bold text-white">5M+</p>
                                <p className="text-sm text-gray-400">Views Generated</p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right: Demo video grid */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-glow group">
                            <Image
                                src="/ai_video_hero_1768990988253.png"
                                alt="AI Generated Video Preview"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 rounded-full bg-brand-primary/20 backdrop-blur-sm flex items-center justify-center border border-brand-primary/30">
                                        <svg className="w-5 h-5 text-brand-primary" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-white">Cinematic Captions</p>
                                        <p className="text-xs text-gray-300">Generated by Veo 3</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2, duration: 0.5 }}
                            className="absolute -top-4 -right-4 bg-gradient-to-r from-brand-primary to-brand-secondary p-4 rounded-xl shadow-glow z-20"
                        >
                            <p className="text-sm font-semibold text-white">⚡ AI-Powered Rendering</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex flex-col items-center gap-2"
                >
                    <p className="text-sm text-gray-400">Scroll to explore</p>
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </motion.div>
            </motion.div>
        </section>
    );
};
