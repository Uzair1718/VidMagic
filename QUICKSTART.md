# MagVid Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies ✅

Dependencies are already installed! You're ready to go.

### Step 2: Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```env
# Required for basic functionality
DATABASE_URL=postgresql://user:password@host/database
GEMINI_API_KEY=your_gemini_api_key_here

# Required for OAuth (can be added later)
YOUTUBE_CLIENT_ID=your_youtube_client_id
YOUTUBE_CLIENT_SECRET=your_youtube_client_secret
FACEBOOK_APP_ID=your_facebook_app_id
FACEBOOK_APP_SECRET=your_facebook_app_secret

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Note:** You can start without OAuth credentials - the landing page and dashboard UI will work without them.

### Step 3: Set Up Database (Optional for UI Testing)

If you want to test the full functionality:

1. Create a free Neon database at [neon.tech](https://neon.tech)
2. Copy the connection string to `.env`
3. Run migrations:
   ```bash
   npm run db:migrate
   ```

**For UI testing only:** You can skip this step and just view the landing page and dashboard.

### Step 4: Start Development Server

```bash
npm run dev
```

This will start Next.js at `http://localhost:3000`

### Step 5: View the Application

Open your browser and visit:

- **Landing Page:** http://localhost:3000
- **Dashboard:** http://localhost:3000/dashboard

---

## 🎨 What You'll See

### Landing Page
- Animated hero section with gradient orbs
- Demo video grid (placeholder previews)
- How it works workflow
- Feature highlights
- Platform integration showcase
- Final CTA

### Dashboard
- YouTube URL input panel
- AI pipeline visualizer
- Generated clips grid (with sample data)

---

## 🧪 Testing Without Full Setup

You can explore the UI without any API keys or database:

1. Just run `npm run dev`
2. Visit the landing page - all animations and sections work
3. Visit the dashboard - UI components render with sample data
4. The "Generate Shorts" button will show an error without API keys (expected)

---

## 📦 Optional: Test with Netlify Functions

To test the serverless functions locally:

```bash
npm run dev:all
```

This starts both Next.js and Netlify Functions at `http://localhost:8888`

---

## 🎬 Optional: Preview Remotion Compositions

To see the video composition preview:

```bash
npm run remotion:preview
```

This opens the Remotion Studio where you can preview the shorts composition.

---

## 🔑 Getting API Keys

### Google Gemini (Free Tier Available)
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy and paste into `.env`

### Neon Database (Free Tier Available)
1. Visit [neon.tech](https://neon.tech)
2. Create a project
3. Copy connection string to `.env`

### YouTube & Facebook (Optional)
Only needed for OAuth and publishing features. Can be added later.

---

## 📁 Project Structure

```
VidMag/
├── app/                    # Next.js pages
│   ├── page.tsx           # Landing page
│   └── dashboard/         # Dashboard
├── components/            # React components
│   ├── ui/               # Reusable UI
│   ├── landing/          # Landing sections
│   └── dashboard/        # Dashboard panels
├── lib/                   # Backend logic
│   └── agents/           # AI agents
├── remotion/              # Video components
└── netlify/functions/     # API endpoints
```

---

## 🎯 Next Steps

1. **Explore the UI** - Check out the landing page and dashboard
2. **Add API keys** - Get Gemini API key for AI features
3. **Set up database** - Create Neon database for full functionality
4. **Read the docs** - Check `README.md` and `deployment_guide.md`
5. **Deploy** - Follow deployment guide to go live on Netlify

---

## 🆘 Troubleshooting

### "Module not found" errors
```bash
npm install
```

### Port already in use
```bash
# Kill process on port 3000
npx kill-port 3000
npm run dev
```

### Build errors
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

---

## 📚 Documentation

- [README.md](file:///e:/VidMag/README.md) - Full project documentation
- [deployment_guide.md](file:///C:/Users/RAHMAN%20COMPUTER/.gemini/antigravity/brain/eb600b24-9f5c-4ea2-b08f-5d4516b97548/deployment_guide.md) - Deployment instructions
- [walkthrough.md](file:///C:/Users/RAHMAN%20COMPUTER/.gemini/antigravity/brain/eb600b24-9f5c-4ea2-b08f-5d4516b97548/walkthrough.md) - Complete feature walkthrough

---

## 🎉 You're All Set!

The MagVid system is ready to use. Start with `npm run dev` and explore the premium UI!
