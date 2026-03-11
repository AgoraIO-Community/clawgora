# Environment Setup

To use Agora voice calling with conversational AI, you need to set up environment variables.

## Steps:

1. Create a `.env.local` file in the root directory (next to `package.json`)

2. Add the following variables:

```bash
# ============================================
# AGORA CONFIGURATION
# ============================================
# Get these from https://console.agora.io/
NEXT_PUBLIC_AGORA_APP_ID=your_app_id_here
NEXT_PUBLIC_AGORA_CHANNEL=your_channel_name_here
# ⚠️ IMPORTANT: Wrap token in quotes if it contains + or = characters
NEXT_PUBLIC_AGORA_TOKEN="your_token_here_or_leave_empty_for_testing"

# Agora REST API Credentials (for Conversational AI)
# Found in Agora Console -> RESTful API section
AGORA_CUSTOMER_ID=your_customer_id_here
AGORA_CUSTOMER_SECRET="your_customer_secret_here"

# ============================================
# LLM CONFIGURATION (REQUIRED)
# ============================================
# Custom LLM with OpenAI-compatible endpoint
CUSTOM_LLM_URL=http://localhost:8000/v1/chat/completions
CUSTOM_LLM_API_KEY=  # Leave empty if no auth needed
CUSTOM_LLM_MODEL=your-model-name

# ============================================
# DEEPGRAM CONFIGURATION (Speech-to-Text)
# ============================================
# Get from https://console.deepgram.com/
DEEPGRAM_API_KEY=your_deepgram_api_key_here

# ============================================
# ELEVENLABS CONFIGURATION (Text-to-Speech)
# ============================================
# Get from https://elevenlabs.io/
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
ELEVENLABS_VOICE_ID=cjVigY5qzO86Huf0OWal  # Default voice (optional)
```

## Getting Your Credentials:

### 1. Agora (Voice Channel & Conversational AI)

1. Sign up at [Agora Console](https://console.agora.io/)
2. Create a new project
3. **App ID**: Copy from project dashboard
4. **Channel Name**: Any string (e.g., "clawgora-main")
5. **Token**: Generate token for UID `1002`
   - When generating token, select UID: `1002` (matches the code)
   - Enable "RTC" privileges
6. **Customer ID & Secret**: 
   - Go to Project Management -> RESTful API
   - Enable "RESTful API" if not already enabled
   - Copy Customer ID and Customer Secret

### 2. Custom LLM (REQUIRED)

Your LLM must be OpenAI-compatible:
1. Must provide standard `/v1/chat/completions` endpoint
2. Must support streaming responses (SSE)
3. Must accept OpenAI-format requests

Configuration:
- Set `CUSTOM_LLM_URL` to your endpoint (e.g., `http://localhost:8000/v1/chat/completions`)
- Set `CUSTOM_LLM_MODEL` to your model name
- Set `CUSTOM_LLM_API_KEY` if auth is required (leave empty if not)

### 3. Deepgram (Speech-to-Text)

1. Sign up at [Deepgram Console](https://console.deepgram.com/)
2. Go to API Keys section
3. Create a new API key
4. Copy the key

### 4. ElevenLabs (Text-to-Speech)

1. Sign up at [ElevenLabs](https://elevenlabs.io/)
2. Go to Profile -> API Keys
3. Copy your API key
4. (Optional) Choose a voice ID from [Voice Library](https://elevenlabs.io/voice-library)

## Example `.env.local`:

```bash
# Agora
NEXT_PUBLIC_AGORA_APP_ID=abc123def456
NEXT_PUBLIC_AGORA_CHANNEL=clawgora-main
# IMPORTANT: Wrap token in quotes if it contains special characters like + or =
NEXT_PUBLIC_AGORA_TOKEN="007eJxTYDCS..."
AGORA_CUSTOMER_ID=1234567890
AGORA_CUSTOMER_SECRET="xyz789secret"

# Custom LLM (REQUIRED)
CUSTOM_LLM_URL=http://localhost:8000/v1/chat/completions
CUSTOM_LLM_MODEL=llama-3.1-8b
CUSTOM_LLM_API_KEY=

# Deepgram
DEEPGRAM_API_KEY="abc123def456..."

# ElevenLabs
ELEVENLABS_API_KEY="abc123xyz789..."
ELEVENLABS_VOICE_ID=cjVigY5qzO86Huf0OWal
```

## Important Notes:

- **Never commit `.env.local`** - it's already in `.gitignore`
- **Restart your dev server** after creating/updating `.env.local`
- All API keys are **server-side only** except `NEXT_PUBLIC_*` variables
- For production, use proper token generation with your own token server
- **⚠️ Wrap values in quotes** if they contain special characters like `+`, `=`, `#`, spaces, etc.
  ```bash
  # ✅ Good - wrapped in quotes
  NEXT_PUBLIC_AGORA_TOKEN="007eJxTYDCS+PMtXwd..."
  
  # ❌ Bad - not wrapped (+ will break parsing)
  NEXT_PUBLIC_AGORA_TOKEN=007eJxTYDCS+PMtXwd...
  ```

## Troubleshooting:

### Authentication Errors (401)
- Double-check all API keys are correct
- **Wrap tokens/secrets in quotes** if they contain special characters
- Ensure no extra spaces in `.env.local`
- Verify your Agora project has Conversational AI enabled
- Check API key permissions and quotas on each platform

### Token Contains Special Characters
If your Agora token contains `+`, `=`, `#`, or other special characters:
```bash
# ✅ Correct
NEXT_PUBLIC_AGORA_TOKEN="007eJxTYDCS+PMt..."

# ❌ Wrong - will break
NEXT_PUBLIC_AGORA_TOKEN=007eJxTYDCS+PMt...
```

### Still Not Working?
1. Test your configuration at: `http://localhost:3000/api/agent/test`
2. Check terminal logs for specific error messages
3. Restart your dev server after editing `.env.local`
4. Verify all keys are on separate lines with no extra spaces
