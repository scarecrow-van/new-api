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

const chat: DocsPage = {
  title: 'Chat',
  blocks: [
    {
      kind: 'p',
      parts: ['This section lists every chat API the platform supports.'],
    },
    {
      kind: 'p',
      parts: [
        'Authentication: add ',
        { code: 'Authorization: Bearer YOUR_API_KEY' },
        ' to the request headers. YOUR_API_KEY is an sk-prefixed key created under ',
        { text: 'Token Management', to: '/keys' },
        '. Base address: ',
        { code: '%SERVER%' },
        '.',
      ],
    },
    { kind: 'h2', id: 'endpoints', text: 'Endpoints' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/v1/chat/completions',
          desc: [
            'OpenAI-format chat completions with streaming, tool calling and vision input.',
          ],
          body: `{
  "model": "gpt-4o",
  "messages": [
    { "role": "system", "content": "You are a helpful assistant." },
    { "role": "user", "content": "Hello!" }
  ],
  "stream": false,
  "temperature": 0.7
}`,
        },
        {
          method: 'POST',
          path: '/v1/responses',
          desc: [
            'OpenAI Responses format with stateful conversations, built-in tools and reasoning parameters.',
          ],
          body: `{
  "model": "gpt-4o",
  "input": "Tell me a haiku about programming.",
  "stream": false
}`,
        },
        {
          method: 'POST',
          path: '/v1/messages',
          desc: [
            'Anthropic Claude native format, ready for the Claude SDK and Claude Code.',
          ],
          body: `{
  "model": "claude-sonnet-4-20250514",
  "max_tokens": 1024,
  "messages": [
    { "role": "user", "content": "Hello, Claude" }
  ]
}`,
        },
        {
          method: 'POST',
          path: '/v1beta/models/{model}:generateContent',
          urlPath: '/v1beta/models/gemini-2.0-flash:generateContent',
          desc: [
            'Google Gemini native format (non-streaming). Replace {model} in the path with a concrete model name.',
          ],
          body: `{
  "contents": [
    { "role": "user", "parts": [{ "text": "Hello, Gemini!" }] }
  ],
  "generationConfig": { "temperature": 0.7, "maxOutputTokens": 1024 }
}`,
        },
        {
          method: 'POST',
          path: '/v1beta/models/{model}:streamGenerateContent',
          urlPath:
            '/v1beta/models/gemini-2.0-flash:streamGenerateContent?alt=sse',
          desc: [
            'Google Gemini native format (streaming SSE). The request body matches the non-streaming call; append ?alt=sse to the URL.',
          ],
          body: `{
  "contents": [
    { "role": "user", "parts": [{ "text": "Hello, Gemini!" }] }
  ]
}`,
        },
      ],
    },
    { kind: 'h2', id: 'notes', text: 'Notes' },
    {
      kind: 'ul',
      items: [
        [
          'For streaming responses, set ',
          { code: 'stream=true' },
          ' in the request and handle ',
          { code: 'data' },
          ' events per the SSE protocol.',
        ],
        [
          'Claude, Gemini and similar models can be called through ',
          { code: '/v1/chat/completions' },
          ', or through their own native formats.',
        ],
        [
          'Tool calling (function calling) is controlled by the ',
          { code: 'tools' },
          ' and ',
          { code: 'tool_choice' },
          ' fields; see the OpenAI documentation for details.',
        ],
      ],
    },
  ],
}

const embeddings: DocsPage = {
  title: 'Embeddings',
  blocks: [
    {
      kind: 'p',
      parts: [
        'Encode text into high-dimensional vectors — the foundation for RAG, semantic search, clustering and similarity scoring.',
      ],
    },
    { kind: 'h2', id: 'endpoint', text: 'Endpoint' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/v1/embeddings',
          desc: [
            'OpenAI-format text embeddings for semantic search, RAG and more. ',
            { code: 'input' },
            ' accepts a single string or an array of strings.',
          ],
          body: `{
  "model": "text-embedding-3-small",
  "input": "The food was delicious and the service was excellent."
}`,
        },
      ],
    },
    { kind: 'h2', id: 'tips', text: 'Usage tips' },
    {
      kind: 'ul',
      items: [
        [
          'The ',
          { code: 'input' },
          ' field accepts a single string or an array of strings; batch several texts per request to cut overhead.',
        ],
        [
          { code: 'text-embedding-3-small' },
          ' produces 1536 dimensions and ',
          { code: '3-large' },
          ' produces 3072; reduce them with the ',
          { code: 'dimensions' },
          ' parameter.',
        ],
        [
          'Returned vectors are already normalized, so cosine similarity can be applied directly.',
        ],
      ],
    },
  ],
}

const images: DocsPage = {
  title: 'Images',
  blocks: [
    {
      kind: 'p',
      parts: [
        'Covers two OpenAI-compatible endpoints — text-to-image and image editing — plus the Midjourney Proxy async task API.',
      ],
    },
    { kind: 'h2', id: 'openai-images', text: 'OpenAI-compatible images' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/v1/images/generations',
          desc: [
            'OpenAI-format text-to-image (DALL-E / gpt-image and others).',
          ],
          body: `{
  "model": "dall-e-3",
  "prompt": "A cute cat wearing sunglasses, photorealistic",
  "n": 1,
  "size": "1024x1024",
  "response_format": "url"
}`,
        },
        {
          method: 'POST',
          path: '/v1/images/edits',
          desc: [
            'OpenAI-format image editing. The request uses ',
            { code: 'multipart/form-data' },
            '.',
          ],
          formData: [
            'image=@/path/to/source.png',
            'mask=@/path/to/mask.png',
            'prompt=Replace the sky with northern lights',
            'model=dall-e-2',
            'n=1',
            'size=1024x1024',
          ],
        },
      ],
    },
    { kind: 'h2', id: 'midjourney', text: 'Midjourney Proxy' },
    {
      kind: 'p',
      parts: ['Async task model: submit a task, then poll for the result.'],
    },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/mj/submit/imagine',
          desc: [
            'Midjourney Proxy creates an imagine task. ',
            { code: 'botType' },
            ' accepts ',
            { code: 'MID_JOURNEY' },
            ' or ',
            { code: 'NIJI_JOURNEY' },
            '.',
          ],
          body: `{
  "prompt": "Cat with hat, cinematic lighting --ar 16:9 --v 6",
  "botType": "MID_JOURNEY",
  "notifyHook": "",
  "state": ""
}`,
        },
        {
          method: 'POST',
          path: '/mj/submit/change',
          desc: [
            'Midjourney Proxy runs follow-up actions such as U/V/Reroll. ',
            { code: 'taskId' },
            ' and ',
            { code: 'customId' },
            ' come from the imagine task.',
          ],
          body: `{
  "taskId": "1742700000000000",
  "action": "UPSCALE",
  "index": 1,
  "customId": "MJ::JOB::upsample::1::xxxxxxxx",
  "notifyHook": ""
}`,
        },
        {
          method: 'GET',
          path: '/mj/task/{id}/fetch',
          urlPath: '/mj/task/1742700000000000/fetch',
          desc: [
            'Query Midjourney task status and result images. No request body.',
          ],
        },
      ],
    },
  ],
}

const audio: DocsPage = {
  title: 'Audio',
  blocks: [
    {
      kind: 'p',
      parts: [
        'Text-to-speech (TTS), speech-to-text and cross-language speech translation, all compatible with the OpenAI interface.',
      ],
    },
    { kind: 'h2', id: 'endpoints', text: 'Endpoints' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/v1/audio/speech',
          desc: [
            'Text-to-speech (TTS) returns an audio stream (MP3 / WAV / Opus and more).',
          ],
          body: `{
  "model": "tts-1",
  "input": "Hello, this is a text to speech test.",
  "voice": "alloy",
  "response_format": "mp3"
}`,
          curlExtra: '--output speech.mp3',
        },
        {
          method: 'POST',
          path: '/v1/audio/transcriptions',
          desc: [
            'Speech-to-text over ',
            { code: 'multipart/form-data' },
            ', with automatic multi-language detection.',
          ],
          formData: [
            'file=@/path/to/audio.mp3',
            'model=whisper-1',
            'response_format=json',
          ],
        },
        {
          method: 'POST',
          path: '/v1/audio/translations',
          desc: [
            'Translates speech in any language into English text over ',
            { code: 'multipart/form-data' },
            '.',
          ],
          formData: ['file=@/path/to/audio.mp3', 'model=whisper-1'],
        },
      ],
    },
    { kind: 'h2', id: 'formats', text: 'Supported formats' },
    {
      kind: 'ul',
      items: [
        ['Audio output: mp3 / opus / aac / flac / wav / pcm'],
        ['Speech input: mp3 / mp4 / m4a / wav / webm / mpeg / mpga'],
        ['File size: up to 25MB per file; split larger files in advance.'],
      ],
    },
  ],
}

export const pagesApi1: Record<string, DocsPage> = {
  'api/chat': chat,
  'api/embeddings': embeddings,
  'api/images': images,
  'api/audio': audio,
}
