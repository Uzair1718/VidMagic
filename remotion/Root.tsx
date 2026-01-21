import { Composition } from 'remotion';
import { ShortsComposition } from './compositions/ShortsComposition';

export const RemotionRoot: React.FC = () => {
    return (
        <>
            <Composition
                id="ShortsVideo"
                component={ShortsComposition}
                durationInFrames={1800} // 60 seconds at 30fps
                fps={30}
                width={1080}
                height={1920}
                defaultProps={{
                    videoUrl: '',
                    transcript: [],
                    captions: [],
                    emojis: [],
                    visualConfig: {
                        captionStyle: 'modern',
                        backgroundColor: '#000000',
                        accentColor: '#6366F1',
                    },
                }}
            />
        </>
    );
};
