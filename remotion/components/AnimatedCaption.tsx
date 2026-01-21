import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface Word {
    word: string;
    startFrame: number;
    endFrame: number;
    isHighlight?: boolean;
}

interface Caption {
    text: string;
    startFrame: number;
    endFrame: number;
    words: Word[];
}

interface AnimatedCaptionProps {
    caption: Caption;
    currentFrame: number;
    style: 'modern' | 'bold' | 'minimal';
    accentColor: string;
}

export const AnimatedCaption: React.FC<AnimatedCaptionProps> = ({
    caption,
    currentFrame,
    style,
    accentColor,
}) => {
    const { fps } = useVideoConfig();

    const getWordStyle = (word: Word) => {
        const isActive = currentFrame >= word.startFrame && currentFrame <= word.endFrame;

        // Pop-in animation
        const scale = spring({
            frame: currentFrame - word.startFrame,
            fps,
            config: {
                damping: 100,
                stiffness: 200,
            },
        });

        // Highlight animation
        const highlightOpacity = word.isHighlight && isActive
            ? interpolate(
                currentFrame - word.startFrame,
                [0, 5, 10],
                [0, 1, 0.8],
                {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                }
            )
            : 0;

        return {
            transform: isActive ? `scale(${scale})` : 'scale(1)',
            color: isActive ? '#FFFFFF' : '#AAAAAA',
            backgroundColor: word.isHighlight && isActive
                ? `rgba(${hexToRgb(accentColor)}, ${highlightOpacity})`
                : 'transparent',
            fontWeight: isActive ? 'bold' : 'normal',
        };
    };

    const containerStyle: React.CSSProperties = {
        position: 'absolute',
        bottom: style === 'modern' ? '20%' : '15%',
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '0 40px',
    };

    const textContainerStyle: React.CSSProperties = {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '12px',
        maxWidth: '90%',
    };

    const baseWordStyle: React.CSSProperties = {
        fontSize: style === 'bold' ? '56px' : style === 'modern' ? '48px' : '40px',
        fontFamily: 'Inter, sans-serif',
        fontWeight: 800,
        textAlign: 'center',
        textShadow: '2px 2px 8px rgba(0, 0, 0, 0.8)',
        padding: '8px 16px',
        borderRadius: '8px',
        transition: 'all 0.2s ease',
    };

    return (
        <div style={containerStyle}>
            <div style={textContainerStyle}>
                {caption.words.map((word, index) => (
                    <span
                        key={index}
                        style={{
                            ...baseWordStyle,
                            ...getWordStyle(word),
                        }}
                    >
                        {word.word}
                    </span>
                ))}
            </div>
        </div>
    );
};

// Helper function to convert hex to RGB
function hexToRgb(hex: string): string {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
        : '99, 102, 241';
}
