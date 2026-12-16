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

export const enMessages: DocsMessages = {
  ui: {
    docsTitle: 'Docs',
    onThisPage: 'On this page',
    previous: 'Previous',
    next: 'Next',
    copy: 'Copy',
    copied: 'Copied to clipboard',
    searchPlaceholder: 'Search docs',
    openMenu: 'Open navigation',
    pageNotFound: 'Page not found',
    backToDocs: 'Back to docs home',
    serverAddressMissingTitle: 'Server address is not configured',
    serverAddressMissingBody:
      'Examples use the current site origin. When using a local tunnel, check that this address is reachable from your API client.',
    placeholderServerAddress: 'https://your-domain.com',
  },
  availability:
    'Available models and endpoints depend on account permissions, channels and enabled plugins. Check model names in the model catalog before sending requests.',
  nav: [
    {
      key: 'guide',
      title: 'Getting Started',
      items: [
        { path: '/docs', label: 'Introduction', hideInSidebar: true },
        { path: '/docs/guide/getting-started', label: 'Quick Start' },
        { path: '/docs/guide/examples', label: 'Code Examples' },
        { path: '/docs/guide/reference', label: 'API Reference' },
        { path: '/docs/guide/data-export', label: 'Usage Logs' },
      ],
    },
    {
      key: 'api',
      title: 'API Reference',
      items: [
        { path: '/docs/api/chat', label: 'Chat' },
        { path: '/docs/api/embeddings', label: 'Embeddings' },
        { path: '/docs/api/images', label: 'Images' },
        { path: '/docs/api/audio', label: 'Audio' },
        { path: '/docs/api/rerank', label: 'Rerank' },
        { path: '/docs/api/realtime', label: 'Realtime' },
        { path: '/docs/api/music', label: 'Music' },
        { path: '/docs/api/video', label: 'Video' },
      ],
    },
    {
      key: 'tools-cli',
      title: 'Integrations · CLI',
      items: [
        { path: '/docs/tools/claude-code', label: 'Claude Code' },
        { path: '/docs/tools/codex', label: 'Codex (OpenAI)' },
        { path: '/docs/tools/opencode', label: 'OpenCode' },
        { path: '/docs/tools/openclaw', label: 'OpenClaw' },
      ],
    },
    {
      key: 'tools-ide',
      title: 'Integrations · IDE',
      items: [
        { path: '/docs/tools/cursor', label: 'Cursor' },
        { path: '/docs/tools/trae', label: 'TRAE' },
      ],
    },
    {
      key: 'tools-vscode',
      title: 'Integrations · VS Code',
      items: [
        { path: '/docs/tools/continue', label: 'Continue' },
        { path: '/docs/tools/cline', label: 'Cline' },
        { path: '/docs/tools/kilo-code', label: 'Kilo Code' },
      ],
    },
    {
      key: 'tools-desktop',
      title: 'Integrations · Desktop',
      items: [
        {
          path: '/docs/tools/desktop',
          label: 'Cherry Studio / ChatBox / NextChat',
        },
      ],
    },
    {
      key: 'other',
      title: 'Other',
      items: [{ path: '/docs/faq', label: 'FAQ' }],
    },
  ],
  home: {
    heroTitleSuffix: 'Docs',
    heroSubtitle: 'AI Model Aggregation Platform',
    tagline:
      'OpenAI API compatible, with one-stop access to leading AI models. One interface, one bill, one dashboard.',
    ctaPrimary: 'Quick Start',
    ctaSecondary: 'API Reference',
    features: [
      {
        icon: '🚀',
        title: 'OpenAI Compatible',
        desc: 'Fully compatible with the OpenAI API format, so existing SDKs and integrations migrate with almost no changes.',
      },
      {
        icon: '🤖',
        title: 'Many Models',
        desc: 'GPT, Claude, Gemini, DeepSeek, Qwen and more, plus image, video and audio capabilities.',
      },
      {
        icon: '🔒',
        title: 'Secure',
        desc: 'API key management, usage analytics, rate limits and enterprise governance.',
      },
      {
        icon: '💰',
        title: 'Unified Billing',
        desc: 'Review usage by model and date. Pricing depends on site settings.',
      },
      {
        icon: '📊',
        title: 'Real-time Monitoring',
        desc: 'Logs and statistics endpoints surface usage trends and account balance quickly.',
      },
    ],
    blocks: [
      { kind: 'h2', id: 'quick-start', text: 'Quick Start' },
      { kind: 'h3', id: 'install-sdk', text: 'Install the SDK' },
      {
        kind: 'codes',
        blocks: [
          { label: 'Python', lang: 'bash', code: 'pip install openai' },
          { label: 'Node.js', lang: 'bash', code: 'npm install openai' },
          {
            label: 'cURL',
            lang: 'bash',
            code: '# No install needed, use curl directly',
          },
        ],
      },
      { kind: 'h3', id: 'first-request', text: 'Send your first request' },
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
      { kind: 'h2', id: 'supported-models', text: 'Supported models' },
      {
        kind: 'table',
        headers: ['Type', 'Models', 'Description'],
        rows: [
          [
            ['Chat'],
            ['GPT-4o · Claude · Gemini · DeepSeek · Qwen'],
            ['Multi-turn dialogue, tool calling, streaming and vision input'],
          ],
          [
            ['Embeddings'],
            ['text-embedding-3-small / large'],
            ['For RAG and semantic search'],
          ],
          [
            ['Images'],
            ['GPT Image · DALL-E · Midjourney · Gemini Image'],
            ['Text-to-image, editing'],
          ],
          [
            ['Audio'],
            ['TTS · Whisper'],
            ['Speech synthesis, recognition and translation'],
          ],
          [
            ['Video'],
            ['Kling · Sora · Seedance 2.0'],
            ['Text-to-video, image-to-video, keyframes and reference video'],
          ],
        ],
      },
      { kind: 'h2', id: 'why', text: 'Why choose us?' },
      {
        kind: 'ul',
        items: [
          [
            { bold: 'One interface' },
            ': a single API key unlocks many models and modalities.',
          ],
          [
            { bold: 'Solid docs' },
            ': from quick start to API lookup, structured for team use.',
          ],
          [
            { bold: 'Fast onboarding' },
            ': OpenAI-compatible by default, minimal changes to existing apps.',
          ],
          [
            { bold: 'Every modality' },
            ': chat, embeddings, images, audio, video, music and realtime in one place.',
          ],
        ],
      },
      {
        kind: 'banner',
        title: 'Next steps',
        parts: [
          { text: 'Quick Start', to: '/docs/guide/getting-started' },
          ' · ',
          { text: 'Full API reference', to: '/docs/guide/reference' },
          ' · ',
          { text: 'Browse models', to: '/pricing' },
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
