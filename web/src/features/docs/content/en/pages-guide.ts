/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import type { DocsPage } from '../types'

const gettingStarted: DocsPage = {
  title: 'Quick Start',
  blocks: [
    {
      kind: 'p',
      parts: [
        'This platform is OpenAI API compatible. Four steps are enough to make your first call in a few minutes.',
      ],
    },
    { kind: 'h2', id: 'steps', text: 'Four steps' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Create an account',
          parts: [
            'Open the home page, click register and create an account, then sign in to the console.',
          ],
        },
        {
          title: 'Add credit',
          parts: [
            'Go to',
            { text: 'Wallet', to: '/wallet' },
            'and top up your balance.',
          ],
        },
        {
          title: 'Create a token',
          parts: [
            'Go to',
            { text: 'API keys', to: '/keys' },
            'and create an API token. Create a separate token per use case so usage is easy to track.',
          ],
        },
        {
          title: 'Configure the API address',
          parts: ['Use the address below as your API Base URL:'],
        },
      ],
    },
    { kind: 'code', lang: 'text', code: '%SERVER%' },
    { kind: 'h2', id: 'auth', text: 'Authentication' },
    {
      kind: 'p',
      parts: [
        'Send the header ',
        { code: 'Authorization: Bearer YOUR_API_KEY' },
        '. YOUR_API_KEY is the sk- prefixed key created in ',
        { text: 'API keys', to: '/keys' },
        '.',
      ],
    },
    { kind: 'h2', id: 'next', text: 'Next steps' },
    {
      kind: 'ul',
      items: [
        [
          {
            text: 'cURL / Python / Node.js examples',
            to: '/docs/guide/examples',
          },
        ],
        [{ text: 'Full API reference', to: '/docs/api/chat' }],
        [
          {
            text: 'Set up Claude Code / Cursor and other tools',
            to: '/docs/tools/claude-code',
          },
        ],
      ],
    },
  ],
}

const examples: DocsPage = {
  title: 'Code Examples',
  blocks: [
    {
      kind: 'p',
      parts: [
        'The examples below cover the most common scenarios. Copy one and replace YOUR_API_KEY.',
      ],
    },
    { kind: 'h2', id: 'basic', text: 'Basic chat' },
    {
      kind: 'codes',
      blocks: [
        {
          label: 'cURL',
          lang: 'bash',
          code: `curl %SERVER%/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`,
        },
        {
          label: 'Python',
          lang: 'python',
          code: `from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="%SERVER%/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello!"}]
)
print(response.choices[0].message.content)`,
        },
        {
          label: 'Node.js',
          lang: 'javascript',
          code: `import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "YOUR_API_KEY",
  baseURL: "%SERVER%/v1"
});

const response = await client.chat.completions.create({
  model: "gpt-4o",
  messages: [{ role: "user", content: "Hello!" }]
});
console.log(response.choices[0].message.content);`,
        },
      ],
    },
    { kind: 'h2', id: 'stream', text: 'Streaming' },
    {
      kind: 'p',
      parts: [
        'Enable streaming for chat and reasoning workloads; it noticeably lowers time to first token.',
      ],
    },
    {
      kind: 'codes',
      blocks: [
        {
          label: 'Python',
          lang: 'python',
          code: `from openai import OpenAI
client = OpenAI(api_key="YOUR_API_KEY", base_url="%SERVER%/v1")

stream = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Tell me a joke."}],
    stream=True,
)
for chunk in stream:
    print(chunk.choices[0].delta.content or "", end="")`,
        },
        {
          label: 'Node.js',
          lang: 'javascript',
          code: `import OpenAI from "openai";
const client = new OpenAI({ apiKey: "YOUR_API_KEY", baseURL: "%SERVER%/v1" });

const stream = await client.chat.completions.create({
  model: "gpt-4o",
  messages: [{ role: "user", content: "Tell me a joke." }],
  stream: true,
});

for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content || "");
}`,
        },
        {
          label: 'cURL',
          lang: 'bash',
          code: `curl %SERVER%/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Tell me a joke."}],
    "stream": true
  }'`,
        },
      ],
    },
    { kind: 'h2', id: 'vision', text: 'Vision and multimodality' },
    {
      kind: 'p',
      parts: ['GPT-4o, Claude 3.5+ and Gemini 2.0+ accept image input.'],
    },
    {
      kind: 'codes',
      blocks: [
        {
          label: 'Python',
          lang: 'python',
          code: `from openai import OpenAI
client = OpenAI(api_key="YOUR_API_KEY", base_url="%SERVER%/v1")

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{
        "role": "user",
        "content": [
            {"type": "text", "text": "What's in this image?"},
            {"type": "image_url", "image_url": {"url": "https://example.com/cat.jpg"}}
        ]
    }]
)
print(response.choices[0].message.content)`,
        },
        {
          label: 'cURL',
          lang: 'bash',
          code: `curl %SERVER%/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "model": "gpt-4o",
    "messages": [{
      "role": "user",
      "content": [
        {"type": "text", "text": "What is in this image?"},
        {"type": "image_url", "image_url": {"url": "https://example.com/cat.jpg"}}
      ]
    }]
  }'`,
        },
      ],
    },
  ],
}

const reference: DocsPage = {
  title: 'API Reference',
  blocks: [
    {
      kind: 'p',
      parts: [
        'This page indexes every available API by capability. Open a section for full endpoints, parameters and examples.',
      ],
    },
    { kind: 'h2', id: 'basic-info', text: 'Basics' },
    {
      kind: 'table',
      headers: ['Item', 'Value'],
      rows: [
        [['Base URL'], [{ code: '%SERVER%/v1' }]],
        [['Authentication'], [{ code: 'Authorization: Bearer YOUR_API_KEY' }]],
        [['Response format'], [{ code: 'application/json' }]],
        [['OpenAI compatible'], ['Yes']],
        [['Streaming'], [{ code: 'text/event-stream (SSE)' }]],
        [
          ['Billing'],
          ['Per token or per task result, deducted from balance in real time'],
        ],
        [
          ['Error codes'],
          [
            'OpenAI compatible (401 / 403 / 429 / 5xx); the body carries error.code and error.message',
          ],
        ],
      ],
    },
    {
      kind: 'banner',
      tone: 'info',
      title: 'Where do I get an API key?',
      parts: [
        'Sign in, open',
        { text: 'API keys', to: '/keys' },
        'and create an sk- prefixed key. Create one key per service so statistics and revocation stay simple.',
      ],
    },
    { kind: 'h2', id: 'chat-api', text: 'Chat API' },
    {
      kind: 'ul',
      items: [
        [
          {
            text: 'OpenAI Chat / Responses / Claude Messages / Gemini',
            to: '/docs/api/chat',
          },
          ' — one-stop chat completion with streaming, tool calling and vision.',
        ],
      ],
    },
    { kind: 'h2', id: 'embeddings-api', text: 'Embeddings API' },
    {
      kind: 'ul',
      items: [
        [
          { text: 'Text embeddings', to: '/docs/api/embeddings' },
          ' — OpenAI compatible; for RAG, semantic search and clustering.',
        ],
      ],
    },
    { kind: 'h2', id: 'image-api', text: 'Image API' },
    {
      kind: 'ul',
      items: [
        [
          {
            text: 'Text-to-image / edits',
            to: '/docs/api/images',
          },
          ' — GPT Image, DALL-E and Midjourney Proxy.',
        ],
      ],
    },
    { kind: 'h2', id: 'audio-api', text: 'Audio API' },
    {
      kind: 'ul',
      items: [
        [
          {
            text: 'Text-to-speech / Whisper transcription / translation',
            to: '/docs/api/audio',
          },
          ' — all OpenAI compatible.',
        ],
      ],
    },
    { kind: 'h2', id: 'rerank-api', text: 'Rerank API' },
    {
      kind: 'ul',
      items: [
        [
          { text: 'Document relevance reranking', to: '/docs/api/rerank' },
          ' — compatible with Jina / Cohere / Xinference.',
        ],
      ],
    },
    { kind: 'h2', id: 'realtime-api', text: 'Realtime API' },
    {
      kind: 'ul',
      items: [
        [
          {
            text: 'Realtime WebSocket voice conversation',
            to: '/docs/api/realtime',
          },
          ' — low-latency bidirectional audio.',
        ],
      ],
    },
    { kind: 'h2', id: 'music-api', text: 'Music API' },
    {
      kind: 'ul',
      items: [
        [
          { text: 'Suno song and lyric generation', to: '/docs/api/music' },
          ' — async tasks, submit then poll.',
        ],
      ],
    },
    { kind: 'h2', id: 'video-api', text: 'Video API' },
    {
      kind: 'ul',
      items: [
        [
          {
            text: 'Text-to-video / image-to-video / keyframes / Seedance 2.0',
            to: '/docs/api/video',
          },
          ' — OpenAI Video protocol; compatible with Kling / Sora / Doubao Seedance.',
        ],
      ],
    },
    { kind: 'h2', id: 'ops-api', text: 'Usage log API' },
    {
      kind: 'ul',
      items: [
        [
          {
            text: 'Log queries',
            to: '/docs/guide/data-export',
          },
          ' — personal usage and token history.',
        ],
      ],
    },
    { kind: 'h2', id: 'conventions', text: 'Conventions' },
    {
      kind: 'ul',
      items: [
        [
          { bold: 'Methods' },
          ': POST creates or invokes, GET reads, DELETE removes tasks.',
        ],
        [
          { bold: 'Timestamps' },
          ': every returned time is a Unix timestamp in seconds (UTC).',
        ],
        [
          { bold: 'Streaming' },
          ': set stream=true to enable SSE; the stream ends with data: [DONE].',
        ],
        [
          { bold: 'Rate limits' },
          ': exceeded limits return 429; RPM and TPM can be set per token.',
        ],
        [
          { bold: 'Idempotency' },
          ': async image, video and music tasks accept request_id so you can map results back to your own IDs.',
        ],
      ],
    },
    { kind: 'h2', id: 'sdk', text: 'SDKs and examples' },
    {
      kind: 'p',
      parts: [
        'See',
        { text: 'Code Examples', to: '/docs/guide/examples' },
        'for full cURL / Python / Node.js samples, or',
        { text: 'Quick Start', to: '/docs/guide/getting-started' },
        'to get going.',
      ],
    },
  ],
}

export const pagesGuide: Record<string, DocsPage> = {
  'guide/getting-started': gettingStarted,
  'guide/examples': examples,
  'guide/reference': reference,
}
