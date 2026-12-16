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
  title: '重排 Rerank',
  blocks: [
    {
      kind: 'p',
      parts: [
        '对一批候选文档按相关性重新排序，常用于 RAG / 搜索结果二次精排。兼容 Jina / Cohere / Xinference 等服务商格式，统一通过同一路径调用。',
      ],
    },
    { kind: 'h2', id: 'endpoint', text: '端点' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/v1/rerank',
          desc: [
            '文档相关性重排序，兼容 Jina / Cohere / Xinference 等服务商格式。',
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
    { kind: 'h2', id: 'request-params', text: '请求参数' },
    {
      kind: 'table',
      headers: ['参数', '类型', '必填', '说明'],
      rows: [
        [
          ['model'],
          ['string'],
          ['是'],
          ['重排模型名称，需与平台上可用的模型一致。'],
        ],
        [
          ['query'],
          ['string'],
          ['是'],
          ['查询文本，即需要与候选文档比较相关性的问题或关键词。'],
        ],
        [
          ['documents'],
          ['string[]'],
          ['是'],
          ['候选文档数组，按原始顺序传入，返回结果通过 index 指回原文。'],
        ],
        [
          ['top_n'],
          ['integer'],
          ['否'],
          ['只返回相关性最高的前 N 条；不传时返回全部结果。'],
        ],
        [
          ['return_documents'],
          ['boolean'],
          ['否'],
          [
            '是否在结果中附带文档原文。关闭后仅返回 index 与 relevance_score，可减少响应体积。',
          ],
        ],
      ],
    },
    { kind: 'h2', id: 'response', text: '响应示例' },
    {
      kind: 'p',
      parts: [
        'results 按 relevance_score 从高到低排序，index 对应请求中 documents 数组的下标。',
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
    { kind: 'h2', id: 'use-cases', text: '典型用法' },
    {
      kind: 'ul',
      items: [
        [
          '先用向量检索召回 50~200 条，再用 rerank 取 top-N，可显著提升答疑准确率。',
        ],
        ['top_n 与 return_documents 联合使用，方便直接拼接到大模型上下文。'],
        [
          '对价格、标题等短文本做相似度排序时，rerank 通常比纯向量相似度更稳定。',
        ],
      ],
    },
  ],
}

const realtime: DocsPage = {
  title: '实时 Realtime',
  blocks: [
    {
      kind: 'p',
      parts: [
        'OpenAI Realtime WebSocket：低延迟语音对话场景，建立长连接后通过 JSON 消息双向交互，音频与文本事件在同一连接中传输。',
      ],
    },
    { kind: 'h2', id: 'endpoint', text: '端点' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'WS',
          path: '/v1/realtime',
          urlPath: '/v1/realtime?model=gpt-4o-realtime-preview',
          desc: [
            'OpenAI Realtime WebSocket，支持低延迟双向语音对话。建立连接后通过 JSON 消息交互。',
          ],
          customExample: `# 使用 wscat 连接（需要 npm i -g wscat）
wscat -c "%WS_SERVER%/v1/realtime?model=gpt-4o-realtime-preview" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "OpenAI-Beta: realtime=v1"`,
        },
      ],
    },
    { kind: 'h2', id: 'connection-flow', text: '连接流程' },
    {
      kind: 'ol',
      items: [
        ['使用 WebSocket 连接 /v1/realtime，并通过 query 参数指定 model。'],
        ['在请求头中携带 Authorization 与 OpenAI-Beta: realtime=v1。'],
        [
          '连接建立后发送 session.update，配置模态、音色、音频格式与系统提示词。',
        ],
        [
          '通过 input_audio_buffer.append 推送音频，通过 response.* 事件接收识别与合成结果。',
        ],
        ['会话结束后关闭连接。'],
      ],
    },
    { kind: 'h2', id: 'session-update', text: '会话配置示例' },
    {
      kind: 'p',
      parts: ['连接建立后可以发送 session.update 配置本次会话：'],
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
      parts: ['服务端以事件流返回音频增量与文本结果，例如：'],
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
    { kind: 'h2', id: 'notes', text: '注意' },
    {
      kind: 'ul',
      items: [
        [
          '需要使用 wss 协议；HTTP 部署也会被自动升级。若 wscat 连接失败，请将服务地址中的 http(s) 换成 ws(s)。',
        ],
        ['Header 必须包含 OpenAI-Beta: realtime=v1。'],
        ['当前仅 gpt-4o-realtime-preview 等少量模型支持。'],
      ],
    },
  ],
}

const music: DocsPage = {
  title: '音乐 Music',
  blocks: [
    {
      kind: 'p',
      parts: ['Suno API 异步任务：提交歌曲 / 歌词生成 → 轮询查询状态与结果。'],
    },
    { kind: 'h2', id: 'endpoints', text: '端点' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/suno/submit/music',
          desc: [
            'Suno API 生成歌曲。描述模式只填 gpt_description_prompt；自定义模式填 prompt 作为歌词、title、tags。',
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
          desc: ['Suno API 生成歌词。'],
          body: `{
  "prompt": "A song about morning coffee"
}`,
        },
        {
          method: 'GET',
          path: '/suno/fetch/{id}',
          urlPath: '/suno/fetch/abcd1234efgh',
          desc: [
            '查询 Suno 任务状态与生成结果（含 audio_url / video_url / 歌词）。无请求体。',
          ],
        },
      ],
    },
    { kind: 'h2', id: 'modes', text: '两种模式' },
    {
      kind: 'ul',
      items: [
        [
          { bold: '描述模式' },
          '：只填 gpt_description_prompt，由模型自动写词作曲。',
        ],
        [
          { bold: '自定义模式' },
          '：填写 prompt（即歌词）、title、tags，可精确控制风格与文本。',
        ],
      ],
    },
    { kind: 'h2', id: 'flow', text: '调用流程' },
    {
      kind: 'ol',
      items: [
        ['调用 /suno/submit/music 提交生成任务，保存返回的任务 ID。'],
        ['按固定间隔轮询 /suno/fetch/{id}，直到任务进入完成或失败状态。'],
        [
          '从返回的 audio_url / video_url 下载成品，歌词等文本信息同样在返回体中。',
        ],
      ],
    },
    {
      kind: 'banner',
      tone: 'info',
      title: '异步任务',
      parts: [
        '音乐生成耗时通常在数十秒到数分钟，提交接口不会同步返回音频，请勿把提交结果当作最终结果。',
      ],
    },
    { kind: 'h2', id: 'response', text: '返回示例' },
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
    { kind: 'h2', id: 'notes', text: '注意' },
    {
      kind: 'ul',
      items: [
        ['make_instrumental 为 true 时生成纯音乐，不需要填写歌词。'],
        ['mv 用于指定模型版本，需与平台已接入的 Suno 版本一致。'],
        ['轮询查询接口无需请求体，使用 GET 即可。'],
      ],
    },
  ],
}

const video: DocsPage = {
  title: '视频 Video',
  blocks: [
    {
      kind: 'p',
      parts: [
        '通用文生视频 / 图生视频接口，并提供火山方舟 Doubao Seedance Video 接入。',
      ],
    },
    { kind: 'h2', id: 'general', text: '通用视频接口' },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'POST',
          path: '/v1/video/generations',
          desc: [
            '创建文生视频 / 图生视频任务（兼容 Kling / Sora / 即梦 等格式）。image 字段为可选输入图（URL 或 Base64）。',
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
          desc: ['查询视频任务状态与下载地址。无请求体。'],
        },
      ],
    },
    { kind: 'h2', id: 'seedance', text: 'Seedance Video' },
    {
      kind: 'p',
      parts: [
        'Seedance Video 使用官方兼容的视频任务接口。先创建任务，再通过任务查询接口轮询状态和最终视频地址。',
      ],
    },
    { kind: 'h3', id: 'seedance-endpoints', text: '接口地址' },
    {
      kind: 'table',
      headers: ['能力', '方法', '路径'],
      rows: [
        [
          ['创建视频任务'],
          [{ code: 'POST' }],
          [{ code: '/api/v3/contents/generations/tasks' }],
        ],
        [
          ['查询视频任务'],
          [{ code: 'GET' }],
          [{ code: '/api/v3/contents/generations/tasks/{task_id}' }],
        ],
      ],
    },
  ],
}

const dataExport: DocsPage = {
  title: '日志查询',
  blocks: [
    {
      kind: 'p',
      parts: [
        '登录后可在控制台筛选个人日志。通过 API 查询单个令牌的近期记录，可使用下方示例。',
      ],
    },
    {
      kind: 'endpoints',
      endpoints: [
        {
          method: 'GET',
          path: '/api/log/token',
          desc: [
            '使用令牌（Bearer sk-）直接查询该令牌的历史调用记录，便于第三方系统对账。返回最近若干条详情，无需用户会话。',
          ],
          customExample: `curl "%SERVER%/api/log/token" \\
  -H "Authorization: Bearer sk-xxxxxxxxxxxxxxxx"`,
        },
      ],
    },
    { kind: 'p', parts: [{ text: '查看使用日志', to: '/usage-logs' }] },
  ],
}

export const pagesApi2: Record<string, DocsPage> = {
  'api/rerank': rerank,
  'api/realtime': realtime,
  'api/music': music,
  'api/video': video,
  'guide/data-export': dataExport,
}
