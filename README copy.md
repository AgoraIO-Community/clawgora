This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

# MOLTGORA

An 8-bit style conversational AI interface with real-time voice interaction.

## Features

- 🎙️ Real-time voice calling powered by Agora
- 🤖 AI Agent with conversational capabilities
- 🗣️ Speech-to-Text (Deepgram)
- 🧠 LLM Processing (OpenAI GPT-4)
- 🔊 Text-to-Speech (ElevenLabs)
- 📝 Live transcript display
- 🔑 API key management
- 🎨 Retro pixel-art design

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Keys (Required)

Create a `.env.local` file in the root directory with the following keys:

```bash
# Agora (Voice & AI Agent)
NEXT_PUBLIC_AGORA_APP_ID=your_app_id
NEXT_PUBLIC_AGORA_CHANNEL=your_channel_name
NEXT_PUBLIC_AGORA_TOKEN=
AGORA_CUSTOMER_ID=your_customer_id
AGORA_CUSTOMER_SECRET=your_customer_secret

# OpenAI (LLM)
OPENAI_API_KEY=sk-your-key

# Deepgram (Speech-to-Text)
DEEPGRAM_API_KEY=your_key

# ElevenLabs (Text-to-Speech)
ELEVENLABS_API_KEY=your_key
ELEVENLABS_VOICE_ID=21m00Tcm4TlvDq8ikWAM
```

**See `ENV_SETUP.md` for detailed setup instructions** including where to get each API key.

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## How It Works

1. **User joins channel**: Click the microphone button to join the voice channel
2. **AI agent starts**: The app automatically starts a conversational AI agent
3. **Real-time conversation**: 
   - User speaks → Deepgram converts to text
   - OpenAI processes and generates response
   - ElevenLabs converts response to speech
   - Agent speaks back in real-time
4. **End session**: Click the mic button again to leave and stop the agent

## Architecture

```
Frontend (Next.js + React)
├── Voice Channel (Agora RTC SDK)
├── API Routes (/api/agent/*)
└── Backend Services
    ├── Agora Conversational AI Engine
    ├── Deepgram (ASR)
    ├── OpenAI (LLM)
    └── ElevenLabs (TTS)
```

## Project Structure

```
app/
├── api/
│   └── agent/          # Agent start/stop endpoints
├── components/         # React components
├── hooks/             # Custom React hooks
├── lib/               # Utility functions
├── services/          # API services
└── types/             # TypeScript types
```

## Original Next.js Info

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
