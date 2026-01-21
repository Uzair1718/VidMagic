# Grok Whisper Integration

## Overview

MagVid now uses **Grok's Whisper API** for high-quality audio transcription with word-level timestamps. This enables precise caption synchronization for viral short-form videos.

## Features

✅ **Word-Level Timestamps** - Precise timing for each word  
✅ **Whisper Large V3** - Latest and most accurate Whisper model  
✅ **Multi-Language Support** - Auto-detect or specify language  
✅ **Segment-Based Output** - Organized transcript segments  
✅ **SRT Export** - Convert to subtitle format  
✅ **Database Storage** - Transcripts saved for reuse  

## Setup

### 1. Get Grok API Key

1. Visit [Grok Console](https://console.groq.com)
2. Create an account or sign in
3. Navigate to API Keys
4. Create a new API key
5. Copy the key (starts with `gsk_`)

### 2. Add to Environment

Add your Grok API key to `.env`:

```env
GROQ_API_KEY=gsk_your_api_key_here
```

### 3. Install Dependencies

```bash
npm install groq-sdk
```

## Usage

### Basic Transcription

```typescript
import { transcribeAudio } from '@/lib/grok-whisper';

const transcript = await transcribeAudio('./audio.mp3', {
  language: 'en',
  prompt: 'This is a video transcript.',
});

console.log(transcript.text);
console.log(transcript.segments.length);
```

### Transcribe from URL

```typescript
import { transcribeFromUrl } from '@/lib/grok-whisper';

const transcript = await transcribeFromUrl(
  'https://example.com/audio.mp3',
  './temp/audio.mp3',
  { language: 'en' }
);
```

### Using the Agent

```typescript
import { TranscriptionAgent } from '@/lib/agents/transcription';

const transcript = await TranscriptionAgent.transcribe(
  jobId,
  '/path/to/audio.mp3',
  false // isUrl
);
```

### Via Netlify Function

```bash
curl -X POST https://your-domain.netlify.app/api/transcribe \
  -H "Content-Type: application/json" \
  -d '{
    "jobId": 1,
    "audioPath": "/path/to/audio.mp3",
    "isUrl": false
  }'
```

## Response Format

```typescript
{
  text: string;              // Full transcript text
  segments: Array<{
    id: number;
    start: number;           // Start time in seconds
    end: number;             // End time in seconds
    text: string;            // Segment text
    words: Array<{
      word: string;
      start: number;         // Word start time
      end: number;           // Word end time
    }>;
  }>;
  language: string;          // Detected language
  duration: number;          // Total duration
}
```

## Word-Level Timestamps

Extract all words with precise timing:

```typescript
import { extractWordTimestamps } from '@/lib/grok-whisper';

const words = extractWordTimestamps(transcript.segments);

words.forEach(word => {
  console.log(`${word.word}: ${word.start}s - ${word.end}s`);
});
```

## SRT Export

Convert transcript to SRT subtitle format:

```typescript
import { toSRT } from '@/lib/grok-whisper';

const srtContent = toSRT(transcript.segments);
fs.writeFileSync('subtitles.srt', srtContent);
```

## Integration with Caption Agent

The Caption & Copy Agent uses word-level timestamps to generate perfectly synchronized animated captions:

```typescript
import { CaptionCopyAgent } from '@/lib/agents/caption-copy';

const captions = await CaptionCopyAgent.generateCaptions(
  jobId,
  transcript,  // From Grok Whisper
  clipStartTime,
  clipEndTime,
  30  // fps
);
```

## Database Storage

Transcripts are automatically saved to the database:

```sql
CREATE TABLE transcripts (
    id SERIAL PRIMARY KEY,
    job_id INTEGER REFERENCES jobs(id),
    full_text TEXT NOT NULL,
    segments JSONB NOT NULL,
    language TEXT DEFAULT 'en',
    created_at TIMESTAMP DEFAULT NOW()
);
```

Retrieve saved transcript:

```typescript
const transcript = await TranscriptionAgent.getTranscript(jobId);
```

## Supported Audio Formats

- MP3
- MP4 (audio track)
- WAV
- M4A
- FLAC
- OGG

## Language Support

Grok Whisper supports 90+ languages. Specify language code:

```typescript
const transcript = await transcribeAudio('./audio.mp3', {
  language: 'es',  // Spanish
});
```

Or let it auto-detect:

```typescript
const transcript = await transcribeAudio('./audio.mp3');
// transcript.language will contain detected language
```

## Error Handling

```typescript
try {
  const transcript = await transcribeAudio('./audio.mp3');
} catch (error) {
  console.error('Transcription failed:', error.message);
  // Handle error (retry, fallback, etc.)
}
```

## Performance

- **Speed**: ~10x faster than real-time
- **Accuracy**: 95%+ word accuracy
- **Cost**: Pay per second of audio transcribed
- **Limits**: Check Grok API quotas

## Best Practices

1. **Use Prompts**: Provide context for better accuracy
   ```typescript
   prompt: 'This is a tech tutorial about React and Next.js'
   ```

2. **Specify Language**: When known, specify for better results
   ```typescript
   language: 'en'
   ```

3. **Clean Audio**: Better audio quality = better transcription

4. **Cache Results**: Store transcripts in database to avoid re-processing

5. **Handle Errors**: Implement retry logic for API failures

## Troubleshooting

### "API key not found"
- Ensure `GROQ_API_KEY` is set in `.env`
- Restart your dev server after adding the key

### "File not found"
- Check file path is correct
- Ensure file exists and is readable

### "Unsupported format"
- Convert audio to supported format (MP3, WAV, etc.)
- Use FFmpeg for conversion if needed

### "Rate limit exceeded"
- Check your Grok API quota
- Implement request throttling
- Consider upgrading your plan

## Migration from whisper.cpp

If you were using whisper.cpp before:

1. ✅ No code changes needed - API is compatible
2. ✅ Better accuracy with Whisper Large V3
3. ✅ Word-level timestamps included by default
4. ✅ No local installation required
5. ✅ Faster processing (cloud-based)

## Next Steps

- Integrate with video download pipeline
- Implement caption generation using word timestamps
- Add multi-language support to UI
- Set up transcript caching strategy

## Resources

- [Grok API Documentation](https://console.groq.com/docs)
- [Whisper Model Info](https://github.com/openai/whisper)
- [Supported Languages](https://github.com/openai/whisper#available-models-and-languages)
