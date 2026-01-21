import React from 'react';
import { AbsoluteFill, Video } from 'remotion';

interface BackgroundBlurProps {
    videoUrl: string;
}

export const BackgroundBlur: React.FC<BackgroundBlurProps> = ({ videoUrl }) => {
    return (
        <AbsoluteFill
            style={{
                opacity: 0.3,
            }}
        >
            <Video
                src={videoUrl}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'blur(40px)',
                    transform: 'scale(1.1)',
                }}
            />
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.6))',
                }}
            />
        </AbsoluteFill>
    );
};
