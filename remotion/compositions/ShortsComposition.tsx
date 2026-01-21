import React from 'react';
import {
    AbsoluteFill,
    Video,
    useCurrentFrame,
    useVideoConfig,
    interpolate,
} from 'remotion';
import { AnimatedCaption } from '../components/AnimatedCaption';
import { EmojiPopIn } from '../components/EmojiPopIn';
import { BackgroundBlur } from '../components/BackgroundBlur';

export interface TranscriptSegment {
    start: number;
    end: number;
    text: string;
    words: Array<{
        word: string;
        start: number;
        end: number;
    }>;
}

export interface Caption {
    text: string;
    startFrame: number;
    endFrame: number;
    words: Array<{
        word: string;
        startFrame: number;
        endFrame: number;
        isHighlight?: boolean;
    }>;
}

export interface Emoji {
    emoji: string;
    frame: number;
    duration: number;
    position: { x: number; y: number };
}

export interface VisualConfig {
    captionStyle: 'modern' | 'bold' | 'minimal';
    backgroundColor: string;
    accentColor: string;
    enableZoom?: boolean;
    enableBlur?: boolean;
}

export interface ShortsCompositionProps {
    videoUrl: string;
    transcript: TranscriptSegment[];
    captions: Caption[];
    emojis: Emoji[];
    visualConfig: VisualConfig;
}

export const ShortsComposition: React.FC<ShortsCompositionProps> = ({
    videoUrl,
    transcript,
    captions,
    emojis,
    visualConfig,
}) => {
    const frame = useCurrentFrame();
    const { width, height, fps } = useVideoConfig();

    // Smart zoom effect
    const zoom = visualConfig.enableZoom
        ? interpolate(frame, [0, 30, 60], [1, 1.1, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        })
        : 1;

    // Get current caption
    const currentCaption = captions.find(
        (caption) => frame >= caption.startFrame && frame <= caption.endFrame
    );

    // Get current emojis
    const currentEmojis = emojis.filter(
        (emoji) => frame >= emoji.frame && frame < emoji.frame + emoji.duration
    );

    return (
        <AbsoluteFill style={{ backgroundColor: visualConfig.backgroundColor }}>
            {/* Background with optional blur */}
            {visualConfig.enableBlur && videoUrl && (
                <BackgroundBlur videoUrl={videoUrl} />
            )}

            {/* Main video */}
            {videoUrl && (
                <AbsoluteFill
                    style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <div
                        style={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            transform: `scale(${zoom})`,
                        }}
                    >
                        <Video
                            src={videoUrl}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                            }}
                        />
                    </div>
                </AbsoluteFill>
            )}

            {/* Animated captions */}
            {currentCaption && (
                <AnimatedCaption
                    caption={currentCaption}
                    currentFrame={frame}
                    style={visualConfig.captionStyle}
                    accentColor={visualConfig.accentColor}
                />
            )}

            {/* Emoji pop-ins */}
            {currentEmojis.map((emoji, index) => (
                <EmojiPopIn
                    key={`${emoji.frame}-${index}`}
                    emoji={emoji.emoji}
                    startFrame={emoji.frame}
                    duration={emoji.duration}
                    position={emoji.position}
                    currentFrame={frame}
                />
            ))}
        </AbsoluteFill>
    );
};
