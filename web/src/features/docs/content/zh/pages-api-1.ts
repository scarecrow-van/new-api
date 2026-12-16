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
  title: '聊天 Chat',
  blocks: [
    { kind: 'p', parts: ['本节列出本平台支持的所有聊天 API。'] },
    {
      kind: 'p',
      parts: [
        '鉴权方式：在请求头中添加 ',
        { code: 'Authorization: Bearer YOUR_API_KEY' },
        '，YOUR_API_KEY 为',
        { text: '令牌管理', to: '/keys' },
        '中创建的以 sk- 开头的令牌。基础地址：',
        { code: '%SERVER%' },
        '。',
      ],
    },
    { kind: 'h2', id: 'endpoints', text: '端点列表' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/v1/chat/completions',
          desc: ['OpenAI 格式对话补全，支持流式、工具调用、视觉输入。'],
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
            'OpenAI Responses 新格式，支持有状态对话、内置工具、推理参数。',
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
            'Anthropic Claude 原生格式，可直接对接 Claude SDK / Claude Code。',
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
            'Google Gemini 原生格式（非流式），路径中 {model} 需替换为具体模型名。',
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
            'Google Gemini 原生格式（流式 SSE）。请求体与非流式一致，URL 加上 ?alt=sse 即可。',
          ],
          body: `{
  "contents": [
    { "role": "user", "parts": [{ "text": "Hello, Gemini!" }] }
  ]
}`,
        },
      ],
    },
    { kind: 'h2', id: 'notes', text: '注意事项' },
    {
      kind: 'ul',
      items: [
        [
          '流式响应请在请求中设置 ',
          { code: 'stream=true' },
          '，并按 SSE 协议处理 ',
          { code: 'data' },
          ' 事件。',
        ],
        [
          'Claude / Gemini 等模型可以通过相同的 ',
          { code: '/v1/chat/completions' },
          ' 调用，也可以使用各自的原生格式。',
        ],
        [
          '工具调用（function calling）通过 ',
          { code: 'tools' },
          ' 与 ',
          { code: 'tool_choice' },
          ' 字段控制，详见 OpenAI 官方文档。',
        ],
      ],
    },
  ],
}

const embeddings: DocsPage = {
  title: '嵌入 Embeddings',
  blocks: [
    {
      kind: 'p',
      parts: [
        '将文本编码为高维向量，是 RAG、语义检索、聚类、相似度计算等场景的基础能力。',
      ],
    },
    { kind: 'h2', id: 'endpoint', text: '端点' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/v1/embeddings',
          desc: [
            'OpenAI 格式文本向量嵌入，可用于语义检索、RAG 等场景。',
            { code: 'input' },
            ' 支持字符串或字符串数组。',
          ],
          body: `{
  "model": "text-embedding-3-small",
  "input": "The food was delicious and the service was excellent."
}`,
        },
      ],
    },
    { kind: 'h2', id: 'tips', text: '使用提示' },
    {
      kind: 'ul',
      items: [
        [
          { code: 'input' },
          ' 字段支持单字符串或字符串数组，建议每次批量发送多个文本以降低开销。',
        ],
        [
          { code: 'text-embedding-3-small' },
          ' 维度 1536、',
          { code: '3-large' },
          ' 维度 3072，可在 ',
          { code: 'dimensions' },
          ' 参数中减少。',
        ],
        ['返回的向量已归一化，可直接用余弦相似度。'],
      ],
    },
  ],
}

const images: DocsPage = {
  title: '图像 Images',
  blocks: [
    {
      kind: 'p',
      parts: [
        '覆盖文生图、图像编辑两类 OpenAI 兼容接口，以及 Midjourney Proxy 的异步任务接口。',
      ],
    },
    { kind: 'h2', id: 'openai-images', text: 'OpenAI 兼容图像' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/v1/images/generations',
          desc: ['OpenAI 格式文生图（DALL-E / gpt-image 等）。'],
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
            'OpenAI 格式图像编辑，请求为 ',
            { code: 'multipart/form-data' },
            '。',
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
    { kind: 'p', parts: ['异步任务模式：提交任务 → 轮询查询。'] },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/mj/submit/imagine',
          desc: [
            'Midjourney Proxy 创建 imagine 绘图任务，',
            { code: 'botType' },
            ' 可选 ',
            { code: 'MID_JOURNEY' },
            ' / ',
            { code: 'NIJI_JOURNEY' },
            '。',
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
            'Midjourney Proxy 执行 U/V/Reroll 等后续动作，',
            { code: 'taskId' },
            ' 与 ',
            { code: 'customId' },
            ' 由 imagine 任务返回。',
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
          desc: ['查询 Midjourney 任务状态与结果图，无请求体。'],
        },
      ],
    },
  ],
}

const audio: DocsPage = {
  title: '音频 Audio',
  blocks: [
    {
      kind: 'p',
      parts: [
        '文本转语音 (TTS)、语音转文字、跨语种语音翻译，全部兼容 OpenAI 接口规范。',
      ],
    },
    { kind: 'h2', id: 'endpoints', text: '端点' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/v1/audio/speech',
          desc: ['文本转语音 (TTS)，返回音频流（MP3 / WAV / Opus 等）。'],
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
            '语音转文字，请求为 ',
            { code: 'multipart/form-data' },
            '，支持多语言自动识别。',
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
            '将任意语种语音翻译为英文文本，请求为 ',
            { code: 'multipart/form-data' },
            '。',
          ],
          formData: ['file=@/path/to/audio.mp3', 'model=whisper-1'],
        },
      ],
    },
    { kind: 'h2', id: 'formats', text: '支持的格式' },
    {
      kind: 'ul',
      items: [
        ['音频输出：mp3 / opus / aac / flac / wav / pcm'],
        ['语音输入：mp3 / mp4 / m4a / wav / webm / mpeg / mpga'],
        ['单文件大小：≤ 25MB；如更大请提前切片。'],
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
