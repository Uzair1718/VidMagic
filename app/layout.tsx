import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'MagVid - AI-Powered Viral Shorts Generator',
    description: 'Transform long YouTube videos into viral short-form content with AI. Automated clip detection, animated captions, and one-click publishing to YouTube Shorts and Facebook Reels.',
    keywords: ['AI video editing', 'YouTube Shorts', 'Facebook Reels', 'viral content', 'video automation'],
    authors: [{ name: 'MagVid' }],
    openGraph: {
        title: 'MagVid - AI-Powered Viral Shorts Generator',
        description: 'Transform long YouTube videos into viral short-form content with AI',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
