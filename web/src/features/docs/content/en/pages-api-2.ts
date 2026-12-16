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

const rerank: DocsPage = {
  title: 'Rerank',
  blocks: [
    {
      kind: 'p',
      parts: [
        'Reorder a batch of candidate documents by relevance, commonly used for second-stage ranking in RAG and search. Compatible with Jina / Cohere / Xinference formats through a single endpoint.',
      ],
    },
    { kind: 'h2', id: 'endpoint', text: 'Endpoints' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/v1/rerank',
          desc: [
            'Rerank document relevance. Compatible with Jina / Cohere / Xinference formats.',
          ],
          body: `{
  "model": "jina-reranker-v2-base-multilingual",
  "query": "What is the capital of France?",
  "documents": [
    "Paris is the capital of France.",
    "Tokyo is the capital of Japan.",
    "London is in the United Kingdom."
  ],
  "top_n": 2,
  "return_documents": true
}`,
        },
      ],
    },
    { kind: 'h2', id: 'request-params', text: 'Request parameters' },
    {
      kind: 'table',
      headers: ['Parameter', 'Type', 'Required', 'Description'],
      rows: [
        [
          ['model'],
          ['string'],
          ['Yes'],
          [
            'Rerank model name. It must match a model available on the platform.',
          ],
        ],
        [
          ['query'],
          ['string'],
          ['Yes'],
          [
            'Query text: the question or keywords to compare against the candidate documents.',
          ],
        ],
        [
          ['documents'],
          ['string[]'],
          ['Yes'],
          [
            'Candidate documents in their original order. Results point back to them through index.',
          ],
        ],
        [
          ['top_n'],
          ['integer'],
          ['No'],
          [
            'Return only the top N most relevant results. Omit to return all results.',
          ],
        ],
        [
          ['return_documents'],
          ['boolean'],
          ['No'],
          [
            'Include the original document text in the response. Disable it to return only index and relevance_score and reduce payload size.',
          ],
        ],
      ],
    },
    { kind: 'h2', id: 'response', text: 'Response example' },
    {
      kind: 'p',
      parts: [
        'results are sorted by relevance_score in descending order, and index maps to the position in the request documents array.',
      ],
    },
    {
      kind: 'code',
      lang: 'json',
      code: `{
  "id": "rerank-xxxxxxxx",
  "results": [
    {
      "index": 0,
      "relevance_score": 0.9821,
      "document": { "text": "Paris is the capital of France." }
    },
    {
      "index": 2,
      "relevance_score": 0.1043,
      "document": { "text": "London is in the United Kingdom." }
    }
  ],
  "usage": {
    "total_tokens": 42
  }
}`,
    },
    { kind: 'h2', id: 'use-cases', text: 'Common use cases' },
    {
      kind: 'ul',
      items: [
        [
          'Retrieve 50 to 200 candidates with vector search, then use rerank to keep the top N; this noticeably improves answer accuracy.',
        ],
        [
          'Combine top_n with return_documents to paste the most relevant context directly into a model prompt.',
        ],
        [
          'For short texts such as prices or titles, rerank is often more stable than pure vector similarity.',
        ],
      ],
    },
  ],
}

const realtime: DocsPage = {
  title: 'Realtime',
  blocks: [
    {
      kind: 'p',
      parts: [
        'OpenAI Realtime WebSocket: low-latency voice conversations over a long-lived connection, with audio and text events exchanged as JSON messages in both directions.',
      ],
    },
    { kind: 'h2', id: 'endpoint', text: 'Endpoints' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'WS',
          path: '/v1/realtime',
          urlPath: '/v1/realtime?model=gpt-4o-realtime-preview',
          desc: [
            'OpenAI Realtime WebSocket for low-latency, bidirectional voice conversations. Interact with JSON messages after connecting.',
          ],
          customExample: `# Connect with wscat (requires npm i -g wscat)
wscat -c "%WS_SERVER%/v1/realtime?model=gpt-4o-realtime-preview" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "OpenAI-Beta: realtime=v1"`,
        },
      ],
    },
    { kind: 'h2', id: 'connection-flow', text: 'Connection flow' },
    {
      kind: 'ol',
      items: [
        [
          'Open a WebSocket connection to /v1/realtime and specify the model with a query parameter.',
        ],
        ['Send the Authorization header and OpenAI-Beta: realtime=v1.'],
        [
          'After connecting, send session.update to configure modalities, voice, audio format and instructions.',
        ],
        [
          'Push audio with input_audio_buffer.append and receive recognition and synthesis results through response.* events.',
        ],
        ['Close the connection when the session ends.'],
      ],
    },
    { kind: 'h2', id: 'session-update', text: 'Session configuration example' },
    {
      kind: 'p',
      parts: [
        'After the connection is established, send session.update to configure the session:',
      ],
    },
    {
      kind: 'code',
      lang: 'json',
      code: `{
  "type": "session.update",
  "session": {
    "modalities": ["audio", "text"],
    "voice": "alloy",
    "input_audio_format": "pcm16",
    "output_audio_format": "pcm16",
    "instructions": "You are a helpful assistant.",
    "turn_detection": { "type": "server_vad" }
  }
}`,
    },
    {
      kind: 'p',
      parts: [
        'The server streams audio deltas and text results as events, for example:',
      ],
    },
    {
      kind: 'code',
      lang: 'json',
      code: `{
  "type": "response.audio.delta",
  "response_id": "resp_xxxxxxxx",
  "item_id": "item_xxxxxxxx",
  "output_index": 0,
  "content_index": 0,
  "delta": "<base64 audio chunk>"
}`,
    },
    { kind: 'h2', id: 'notes', text: 'Notes' },
    {
      kind: 'ul',
      items: [
        [
          'Use the wss protocol; HTTP deployments are upgraded automatically. If wscat cannot connect, replace http(s) in the server address with ws(s).',
        ],
        ['The OpenAI-Beta: realtime=v1 header is required.'],
        [
          'Only a small set of models such as gpt-4o-realtime-preview is currently supported.',
        ],
      ],
    },
  ],
}

const music: DocsPage = {
  title: 'Music',
  blocks: [
    {
      kind: 'p',
      parts: [
        'Suno API is asynchronous: submit a song or lyrics generation task, then poll for status and results.',
      ],
    },
    { kind: 'h2', id: 'endpoints', text: 'Endpoints' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/suno/submit/music',
          desc: [
            'Generate a song with the Suno API. Description mode only sets gpt_description_prompt; custom mode sets prompt as lyrics plus title and tags.',
          ],
          body: `{
  "gpt_description_prompt": "A relaxing piano lullaby for sleep",
  "make_instrumental": true,
  "mv": "chirp-v3-5",
  "tags": "",
  "title": "",
  "prompt": ""
}`,
        },
        {
          method: 'POST',
          path: '/suno/submit/lyrics',
          desc: ['Generate lyrics with the Suno API.'],
          body: `{
  "prompt": "A song about morning coffee"
}`,
        },
        {
          method: 'GET',
          path: '/suno/fetch/{id}',
          urlPath: '/suno/fetch/abcd1234efgh',
          desc: [
            'Query Suno task status and results, including audio_url, video_url and lyrics. No request body.',
          ],
        },
      ],
    },
    { kind: 'h2', id: 'modes', text: 'Two modes' },
    {
      kind: 'ul',
      items: [
        [
          { bold: 'Description mode' },
          ': set only gpt_description_prompt and let the model write the lyrics and compose the music.',
        ],
        [
          { bold: 'Custom mode' },
          ': provide prompt (the lyrics), title and tags to control style and text precisely.',
        ],
      ],
    },
    { kind: 'h2', id: 'flow', text: 'Call flow' },
    {
      kind: 'ol',
      items: [
        [
          'Call /suno/submit/music to submit a generation task and save the returned task ID.',
        ],
        [
          'Poll /suno/fetch/{id} at a fixed interval until the task completes or fails.',
        ],
        [
          'Download the finished track from audio_url or video_url. Lyrics and other text fields are returned in the same response.',
        ],
      ],
    },
    {
      kind: 'banner',
      tone: 'info',
      title: 'Asynchronous tasks',
      parts: [
        'Music generation usually takes tens of seconds to several minutes. The submit endpoint does not return audio synchronously, so do not treat its response as the final result.',
      ],
    },
    { kind: 'h2', id: 'response', text: 'Response example' },
    {
      kind: 'code',
      lang: 'json',
      code: `{
  "code": "success",
  "message": "",
  "data": {
    "task_id": "abcd1234efgh",
    "action": "MUSIC",
    "status": "succeeded",
    "submit_time": 1735689600,
    "start_time": 1735689610,
    "finish_time": 1735689750,
    "progress": "100%",
    "data": {
      "audio_url": "https://example.com/song.mp3",
      "video_url": "https://example.com/song.mp4",
      "image_url": "https://example.com/cover.png",
      "title": "Morning Coffee",
      "tags": "acoustic, pop"
    }
  }
}`,
    },
    { kind: 'h2', id: 'notes', text: 'Notes' },
    {
      kind: 'ul',
      items: [
        [
          'Set make_instrumental to true for instrumental tracks; lyrics are then unnecessary.',
        ],
        [
          'mv selects the model version and must match a Suno version available on the platform.',
        ],
        ['The polling endpoint takes no request body; call it with GET.'],
      ],
    },
  ],
}

const video: DocsPage = {
  title: 'Video',
  blocks: [
    {
      kind: 'p',
      parts: [
        'General text-to-video and image-to-video endpoints, plus Volcano Ark Doubao Seedance Video support.',
      ],
    },
    { kind: 'h2', id: 'general', text: 'General video endpoints' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/v1/video/generations',
          desc: [
            'Create a text-to-video or image-to-video task (compatible with Kling / Sora / Jimeng formats). image is an optional input image (URL or Base64).',
          ],
          body: `{
  "model": "kling-v1",
  "prompt": "Astronaut walking on the moon, cinematic shot",
  "duration": 5.0,
  "width": 1024,
  "height": 1024,
  "fps": 30,
  "n": 1,
  "response_format": "url"
}`,
        },
        {
          method: 'GET',
          path: '/v1/video/generations/{id}',
          urlPath: '/v1/video/generations/abcd1234efgh',
          desc: ['Query video task status and download URL. No request body.'],
        },
      ],
    },
    { kind: 'h2', id: 'seedance', text: 'Seedance Video' },
    {
      kind: 'p',
      parts: [
        'Seedance Video uses the official compatible video task API. Create a task first, then poll the task query endpoint for status and the final video URL.',
      ],
    },
    { kind: 'h3', id: 'seedance-endpoints', text: 'Endpoints' },
    {
      kind: 'table',
      headers: ['Capability', 'Method', 'Path'],
      rows: [
        [
          ['Create video task'],
          [{ code: 'POST' }],
          [{ code: '/api/v3/contents/generations/tasks' }],
        ],
        [
          ['Query video task'],
          [{ code: 'GET' }],
          [{ code: '/api/v3/contents/generations/tasks/{task_id}' }],
        ],
      ],
    },
  ],
}

const dataExport: DocsPage = {
  title: 'Query usage logs',
  blocks: [
    {
      kind: 'p',
      parts: [
        'Sign in to filter personal usage logs in the console. To retrieve recent logs for one key, use the example below.',
      ],
    },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'GET',
          path: '/api/log/token',
          desc: [
            'Query the call history of a token directly with Bearer sk- auth, for third-party reconciliation. Returns recent detail records and needs no user session.',
          ],
          customExample: `curl "%SERVER%/api/log/token" \\
  -H "Authorization: Bearer sk-xxxxxxxxxxxxxxxx"`,
        },
      ],
    },
    { kind: 'p', parts: [{ text: 'Open usage logs', to: '/usage-logs' }] },
  ],
}

export const pagesApi2: Record<string, DocsPage> = {
  'api/rerank': rerank,
  'api/realtime': realtime,
  'api/music': music,
  'api/video': video,
  'guide/data-export': dataExport,
}
