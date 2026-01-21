# MagVid

AI-powered viral shorts generation platform. Transform long YouTube videos into engaging short-form content with automated captions, emojis, and one-click publishing.

## Features

- 🤖 **Autonomous AI Agents**: 9 specialized agents work together to analyze, edit, and optimize content
- 🎬 **Remotion Rendering**: Studio-quality video output with animated captions and effects
- 📱 **Platform Integration**: Direct publishing to YouTube Shorts and Facebook Reels
- ⚡ **Lightning Fast**: Generate multiple shorts in minutes
- 🎨 **Premium Design**: Modern, motion-rich UI built with Next.js and Framer Motion

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Netlify Functions, Neon (Postgres)
- **Video**: Remotion
- **AI**: Google Gemini, Grok Whisper (transcription)
- **Deployment**: Netlify

## Getting Started

### Prerequisites

- Node.js 18+
- Neon database account
- Google Gemini API key
- Grok API key (for Whisper transcription)
- YouTube Data API credentials
- Facebook Graph API credentials

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd VidMag
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your API keys and database connection string.

4. Run database migrations:
```bash
npm run db:migrate
```

5. Start development server:
```bash
npm run dev:all
```

This will start both the Next.js dev server and Netlify Functions.

### Development

- **Frontend**: `npm run dev` - Start Next.js dev server
- **Functions**: `npm run netlify:dev` - Start Netlify Functions locally
- **Both**: `npm run dev:all` - Start everything
- **Remotion Preview**: `npm run remotion:preview` - Preview video compositions

## Project Structure

```
VidMag/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Landing page
│   ├── dashboard/         # Dashboard pages
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── landing/          # Landing page sections
│   └── dashboard/        # Dashboard components
├── lib/                   # Utilities and agents
│   ├── agents/           # AI agents
│   ├── db.ts             # Database connection
│   ├── gemini.ts         # Gemini API client
│   └── job-queue.ts      # Job management
├── remotion/              # Remotion video components
│   ├── compositions/     # Video compositions
│   ├── components/       # Reusable video components
│   └── Root.tsx          # Remotion root
├── netlify/
│   └── functions/        # Serverless API functions
├── db/
│   └── schema.sql        # Database schema
└── public/               # Static assets
```

## Database Setup

The application uses Neon (Postgres-compatible) database. To set up:

1. Create a Neon database at [neon.tech](https://neon.tech)
2. Copy the connection string to `.env` as `DATABASE_URL`
3. Run migrations: `npm run db:migrate`
4. Test connection: `npm run db:test`

## Deployment

### Netlify

1. Connect your repository to Netlify
2. Set environment variables in Netlify dashboard
3. Deploy!

Build settings:
- Build command: `npm run build`
- Publish directory: `.next`
- Functions directory: `netlify/functions`

## API Endpoints

- `POST /api/youtube-ingest` - Create new job from YouTube URL
- `GET /api/job-status?jobId=<id>` - Get job status and clips
- `POST /api/orchestrator` - Trigger job processing
- `GET /api/oauth-youtube` - YouTube OAuth callback
- `GET /api/oauth-facebook` - Facebook OAuth callback

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## License

MIT License - see LICENSE file for details

## Support

For support, email support@magvid.com or open an issue on GitHub.
