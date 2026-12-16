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
  title: '快速开始',
  blocks: [
    {
      kind: 'p',
      parts: [
        '本平台兼容 OpenAI API 格式，按下方四个步骤即可在数分钟内完成第一次调用。',
      ],
    },
    { kind: 'h2', id: 'steps', text: '四步上手' },
    {
      kind: 'steps',
      steps: [
        {
          title: '注册账号',
          parts: [
            '访问平台首页，点击注册按钮创建账号。注册完成后登录进入控制台。',
          ],
        },
        {
          title: '获取额度',
          parts: [
            '进入',
            { text: '钱包充值', to: '/wallet' },
            '页面，选择合适的充值方式获取调用额度。',
          ],
        },
        {
          title: '创建令牌',
          parts: [
            '进入',
            { text: '令牌管理', to: '/keys' },
            '页面，创建 API 令牌。建议为不同用途创建独立令牌，便于管理和追踪用量。',
          ],
        },
        {
          title: '配置 API 地址',
          parts: ['将以下地址配置为你的 API Base URL：'],
        },
      ],
    },
    {
      kind: 'code',
      lang: 'text',
      code: '%SERVER%',
    },
    { kind: 'h2', id: 'auth', text: '鉴权方式' },
    {
      kind: 'p',
      parts: [
        '在请求头中添加 ',
        { code: 'Authorization: Bearer YOUR_API_KEY' },
        '，YOUR_API_KEY 为',
        { text: '令牌管理', to: '/keys' },
        '中创建的以 sk- 开头的令牌。',
      ],
    },
    { kind: 'h2', id: 'next', text: '下一步' },
    {
      kind: 'ul',
      items: [
        [
          {
            text: '查看 cURL / Python / Node.js 调用示例',
            to: '/docs/guide/examples',
          },
        ],
        [{ text: '完整 API 参考', to: '/docs/api/chat' }],
        [
          {
            text: '接入 Claude Code / Cursor 等开发工具',
            to: '/docs/tools/claude-code',
          },
        ],
      ],
    },
  ],
}

const examples: DocsPage = {
  title: '代码示例',
  blocks: [
    {
      kind: 'p',
      parts: [
        '以下示例覆盖最常用的调用场景，可直接复制后替换 YOUR_API_KEY 使用。',
      ],
    },
    { kind: 'h2', id: 'basic', text: '基础对话' },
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
    { kind: 'h2', id: 'stream', text: '流式响应' },
    {
      kind: 'p',
      parts: ['对于聊天 / 推理场景建议开启流式输出，能显著降低首字延迟。'],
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
    { kind: 'h2', id: 'vision', text: '视觉理解 / 多模态' },
    {
      kind: 'p',
      parts: ['GPT-4o、Claude 3.5+、Gemini 2.0+ 等模型支持图像输入。'],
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
  title: 'API 参考',
  blocks: [
    {
      kind: 'p',
      parts: [
        '本页是文档入口索引，按能力维度分组列出所有可用 API。点击每个分类查看完整的端点、参数与示例。',
      ],
    },
    { kind: 'h2', id: 'basic-info', text: '基础信息' },
    {
      kind: 'table',
      headers: ['项目', '值'],
      rows: [
        [['Base URL'], [{ code: '%SERVER%/v1' }]],
        [['鉴权方式'], [{ code: 'Authorization: Bearer YOUR_API_KEY' }]],
        [['响应格式'], [{ code: 'application/json' }]],
        [['OpenAI 兼容'], ['是']],
        [['流式协议'], [{ code: 'text/event-stream (SSE)' }]],
        [['计费方式'], ['按 Token / 任务结果计费，余额实时扣减']],
        [
          ['错误码'],
          [
            '与 OpenAI 兼容（401 / 403 / 429 / 5xx），响应体含 error.code 与 error.message',
          ],
        ],
      ],
    },
    {
      kind: 'banner',
      tone: 'info',
      title: '鉴权令牌从哪里获取？',
      parts: [
        '登录后进入',
        { text: '令牌管理', to: '/keys' },
        '创建以 sk- 开头的密钥；强烈建议为不同业务创建独立令牌，便于分项统计与吊销。',
      ],
    },
    { kind: 'h2', id: 'chat-api', text: '聊天 API' },
    {
      kind: 'ul',
      items: [
        [
          {
            text: 'OpenAI Chat / Responses / Claude Messages / Gemini',
            to: '/docs/api/chat',
          },
          ' — 一站式聊天补全；支持流式、工具调用、视觉输入。',
        ],
      ],
    },
    { kind: 'h2', id: 'embeddings-api', text: '嵌入 API' },
    {
      kind: 'ul',
      items: [
        [
          { text: '文本向量嵌入', to: '/docs/api/embeddings' },
          ' — OpenAI 兼容；用于 RAG、语义检索、聚类。',
        ],
      ],
    },
    { kind: 'h2', id: 'image-api', text: '图像 API' },
    {
      kind: 'ul',
      items: [
        [
          { text: '文生图 / 图像编辑', to: '/docs/api/images' },
          ' — GPT Image、DALL-E、Midjourney Proxy。',
        ],
      ],
    },
    { kind: 'h2', id: 'audio-api', text: '音频 API' },
    {
      kind: 'ul',
      items: [
        [
          {
            text: '语音合成 (TTS) / 语音识别 (Whisper) / 翻译',
            to: '/docs/api/audio',
          },
          ' — 全部兼容 OpenAI 接口规范。',
        ],
      ],
    },
    { kind: 'h2', id: 'rerank-api', text: '重排 API' },
    {
      kind: 'ul',
      items: [
        [
          { text: '文档相关性重排序', to: '/docs/api/rerank' },
          ' — 兼容 Jina / Cohere / Xinference。',
        ],
      ],
    },
    { kind: 'h2', id: 'realtime-api', text: '实时 API' },
    {
      kind: 'ul',
      items: [
        [
          { text: 'Realtime WebSocket 语音对话', to: '/docs/api/realtime' },
          ' — 低延迟双向音频流。',
        ],
      ],
    },
    { kind: 'h2', id: 'music-api', text: '音乐 API' },
    {
      kind: 'ul',
      items: [
        [
          { text: 'Suno 歌曲 / 歌词生成', to: '/docs/api/music' },
          ' — 异步任务模式，提交后轮询查询。',
        ],
      ],
    },
    { kind: 'h2', id: 'video-api', text: '视频 API' },
    {
      kind: 'ul',
      items: [
        [
          {
            text: '文生视频 / 图生视频 / 首尾帧 / Seedance 2.0',
            to: '/docs/api/video',
          },
          ' — OpenAI Video 协议；兼容 Kling / Sora / Doubao Seedance 等。',
        ],
      ],
    },
    { kind: 'h2', id: 'ops-api', text: '日志 API' },
    {
      kind: 'ul',
      items: [
        [
          { text: '日志查询', to: '/docs/guide/data-export' },
          ' — 查看个人用量和令牌调用记录。',
        ],
      ],
    },
    { kind: 'h2', id: 'conventions', text: '通用约定' },
    {
      kind: 'ul',
      items: [
        [
          { bold: '请求方法' },
          '：POST 用于创建 / 调用；GET 用于查询；DELETE 用于删除任务。',
        ],
        [{ bold: '时间戳' }, '：所有返回时间为 Unix 秒级时间戳（UTC）。'],
        [
          { bold: '流式响应' },
          '：在请求中设置 stream=true 即开启 SSE；以 data: [DONE] 标记结束。',
        ],
        [
          { bold: '限流' },
          '：未通过 429 提示频次限制；可在令牌上单独配置 RPM / TPM。',
        ],
        [
          { bold: '幂等' },
          '：图像 / 视频 / 音乐等异步任务可用 request_id 透传业务 ID 便于查询。',
        ],
      ],
    },
    { kind: 'h2', id: 'sdk', text: 'SDK 与示例' },
    {
      kind: 'p',
      parts: [
        '完整的 cURL / Python / Node.js 调用示例请参考',
        { text: '代码示例', to: '/docs/guide/examples' },
        '；想要快速开始可查看',
        { text: '快速开始', to: '/docs/guide/getting-started' },
        '。',
      ],
    },
  ],
}

export const pagesGuide: Record<string, DocsPage> = {
  'guide/getting-started': gettingStarted,
  'guide/examples': examples,
  'guide/reference': reference,
}
