import React from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';

interface EmojiPopInProps {
    emoji: string;
    startFrame: number;
    duration: number;
    position: { x: number; y: number };
    currentFrame: number;
}

export const EmojiPopIn: React.FC<EmojiPopInProps> = ({
    emoji,
    startFrame,
    duration,
    position,
    currentFrame,
}) => {
    const { fps } = useVideoConfig();
    const relativeFrame = currentFrame - startFrame;

    // Pop-in animation
    const scale = spring({
        frame: relativeFrame,
        fps,
        config: {
            damping: 10,
            stiffness: 200,
            mass: 0.5,
        },
    });

    // Fade out at the end
    const opacity = interpolate(
        relativeFrame,
        [0, 5, duration - 10, duration],
        [0, 1, 1, 0],
        {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        }
    );

    // Slight rotation for playfulness
    const rotation = interpolate(
        relativeFrame,
        [0, duration / 2, duration],
        [-10, 10, -10],
        {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        }
    );

    // Float up slightly
    const translateY = interpolate(
        relativeFrame,
        [0, duration],
        [0, -30],
        {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        }
    );

    const style: React.CSSProperties = {
        position: 'absolute',
        left: `${position.x}%`,
        top: `${position.y}%`,
        fontSize: '64px',
        transform: `scale(${scale}) rotate(${rotation}deg) translateY(${translateY}px)`,
        opacity,
        filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5))',
        pointerEvents: 'none',
    };

    return <div style={style}>{emoji}</div>;
};
