import type { DocsMessages } from '../types'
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
import { pagesApi1 } from './pages-api-1'
import { pagesApi2 } from './pages-api-2'
import { pagesFaq } from './pages-faq'
import { pagesGuide } from './pages-guide'
import { pagesTools1 } from './pages-tools-1'
import { pagesTools2 } from './pages-tools-2'

export const zhMessages: DocsMessages = {
  ui: {
    docsTitle: '文档',
    onThisPage: '页面导航',
    previous: '上一页',
    next: '下一页',
    copy: '复制',
    copied: '已复制到剪切板',
    searchPlaceholder: '搜索文档',
    openMenu: '打开目录',
    pageNotFound: '页面不存在',
    backToDocs: '返回文档首页',
    serverAddressMissingTitle: '尚未配置服务器地址',
    serverAddressMissingBody:
      '示例使用当前站点地址。通过本地转发访问时，请在调用 API 的设备上确认该地址可达。',
    placeholderServerAddress: 'https://your-domain.com',
  },
  availability:
    '实际可用的模型和接口取决于账号权限、渠道和已启用的插件。请先在模型广场确认模型名称。',
  nav: [
    {
      key: 'guide',
      title: '入门指南',
      items: [
        { path: '/docs', label: '简介', hideInSidebar: true },
        { path: '/docs/guide/getting-started', label: '快速开始' },
        { path: '/docs/guide/examples', label: '代码示例' },
        { path: '/docs/guide/reference', label: 'API 参考' },
        { path: '/docs/guide/data-export', label: '日志查询' },
      ],
    },
    {
      key: 'api',
      title: 'API 参考',
      items: [
        { path: '/docs/api/chat', label: '聊天 Chat' },
        { path: '/docs/api/embeddings', label: '嵌入 Embeddings' },
        { path: '/docs/api/images', label: '图像 Images' },
        { path: '/docs/api/audio', label: '音频 Audio' },
        { path: '/docs/api/rerank', label: '重排 Rerank' },
        { path: '/docs/api/realtime', label: '实时 Realtime' },
        { path: '/docs/api/music', label: '音乐 Music' },
        { path: '/docs/api/video', label: '视频 Video' },
      ],
    },
    {
      key: 'tools-cli',
      title: '工具集成 · CLI',
      items: [
        { path: '/docs/tools/claude-code', label: 'Claude Code' },
        { path: '/docs/tools/codex', label: 'Codex (OpenAI)' },
        { path: '/docs/tools/opencode', label: 'OpenCode' },
        { path: '/docs/tools/openclaw', label: 'OpenClaw' },
      ],
    },
    {
      key: 'tools-ide',
      title: '工具集成 · IDE',
      items: [
        { path: '/docs/tools/cursor', label: 'Cursor' },
        { path: '/docs/tools/trae', label: 'TRAE' },
      ],
    },
    {
      key: 'tools-vscode',
      title: '工具集成 · VS Code 插件',
      items: [
        { path: '/docs/tools/continue', label: 'Continue' },
        { path: '/docs/tools/cline', label: 'Cline' },
        { path: '/docs/tools/kilo-code', label: 'Kilo Code' },
      ],
    },
    {
      key: 'tools-desktop',
      title: '工具集成 · 桌面客户端',
      items: [
        {
          path: '/docs/tools/desktop',
          label: 'Cherry Studio / ChatBox / NextChat',
        },
      ],
    },
    {
      key: 'other',
      title: '其他',
      items: [{ path: '/docs/faq', label: '常见问题' }],
    },
  ],
  home: {
    heroTitleSuffix: '文档',
    heroSubtitle: 'AI 模型聚合平台',
    tagline:
      '兼容 OpenAI API 格式，一站式接入主流 AI 模型。统一接口、统一计费、统一监控。',
    ctaPrimary: '快速开始',
    ctaSecondary: 'API 参考',
    features: [
      {
        icon: '🚀',
        title: 'OpenAI 兼容',
        desc: '完全兼容 OpenAI API 格式，现有 SDK 与业务调用迁移成本极低。',
      },
      {
        icon: '🤖',
        title: '多模型支持',
        desc: '支持 GPT、Claude、Gemini、DeepSeek、通义千问等主流大模型与图像/视频/音频能力。',
      },
      {
        icon: '🔒',
        title: '安全可靠',
        desc: '支持 API Key 管理、调用统计、频率限制与企业接入治理。',
      },
      {
        icon: '💰',
        title: '统一计费',
        desc: '可按模型和时间查询用量，计费方式以本站配置为准。',
      },
      {
        icon: '📊',
        title: '实时监控',
        desc: '通过日志与统计接口快速定位调用情况、用量趋势与账户余额。',
      },
    ],
    blocks: [
      { kind: 'h2', id: 'quick-start', text: '快速上手' },
      { kind: 'h3', id: 'install-sdk', text: '安装 SDK' },
      {
        kind: 'codes',
        blocks: [
          { label: 'Python', lang: 'bash', code: 'pip install openai' },
          { label: 'Node.js', lang: 'bash', code: 'npm install openai' },
          {
            label: 'cURL',
            lang: 'bash',
            code: '# 无需安装，直接使用 curl 命令',
          },
        ],
      },
      { kind: 'h3', id: 'first-request', text: '发送第一个请求' },
      {
        kind: 'codes',
        blocks: [
          {
            label: 'Python',
            lang: 'python',
            code: `from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="%SERVER%/v1"
)

response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "user", "content": "Hello!"}
    ]
)

print(response.choices[0].message.content)`,
          },
          {
            label: 'Node.js',
            lang: 'javascript',
            code: `import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: "YOUR_API_KEY",
  baseURL: "%SERVER%/v1"
});

const response = await openai.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [{ role: "user", content: "Hello!" }]
});

console.log(response.choices[0].message.content);`,
          },
          {
            label: 'cURL',
            lang: 'bash',
            code: `curl %SERVER%/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "model": "gpt-4o-mini",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`,
          },
        ],
      },
      { kind: 'h2', id: 'supported-models', text: '支持的模型' },
      {
        kind: 'table',
        headers: ['类型', '模型', '描述'],
        rows: [
          [
            ['聊天'],
            ['GPT-4o · Claude · Gemini · DeepSeek · 通义千问'],
            ['支持多轮对话、工具调用、流式输出、视觉输入'],
          ],
          [
            ['嵌入'],
            ['text-embedding-3-small / large'],
            ['用于 RAG、语义检索等场景'],
          ],
          [
            ['图像'],
            ['GPT Image · DALL-E · Midjourney · Gemini Image'],
            ['文生图、图像编辑'],
          ],
          [['音频'], ['TTS · Whisper'], ['文字转语音 / 语音识别 / 翻译']],
          [
            ['视频'],
            ['Kling · Sora · Seedance 2.0'],
            ['文生视频、图生视频、首尾帧、参考图视频'],
          ],
        ],
      },
      { kind: 'h2', id: 'why', text: '为什么选择我们？' },
      {
        kind: 'ul',
        items: [
          [
            { bold: '统一接口' },
            '：一个 API Key 即可访问多个模型和多模态能力。',
          ],
          [
            { bold: '完善文档' },
            '：从快速开始到 API 速查，结构化呈现，便于团队协作。',
          ],
          [
            { bold: '快速接入' },
            '：默认使用 OpenAI 兼容接口，对现有业务侵入低。',
          ],
          [
            { bold: '多模态接口' },
            '：聊天 / 嵌入 / 图像 / 音频 / 视频 / 音乐 / 实时一站式支持。',
          ],
        ],
      },
      {
        kind: 'banner',
        title: '下一步',
        parts: [
          { text: '快速开始', to: '/docs/guide/getting-started' },
          ' · ',
          { text: '查看完整 API 参考', to: '/docs/guide/reference' },
          ' · ',
          { text: '浏览模型广场', to: '/pricing' },
        ],
      },
    ],
  },
  pages: {
    ...pagesGuide,
    ...pagesApi1,
    ...pagesApi2,
    ...pagesTools1,
    ...pagesTools2,
    ...pagesFaq,
  },
}
