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

const cursor: DocsPage = {
  title: 'Cursor',
  tag: 'IDE',
  blocks: [
    {
      kind: 'p',
      parts: [
        'An AI code editor with built-in Chat, Composer and Edit. Connect Cursor custom models through the OpenAI-compatible API.',
      ],
    },
    {
      kind: 'banner',
      tone: 'warn',
      title: 'Clear conflicting environment variables first',
      parts: [
        { code: 'OPENAI_API_KEY' },
        ' · ',
        { code: 'OPENAI_BASE_URL' },
        ' may interfere with Cursor API calls if they are already set. Clear them before configuring.',
      ],
    },
    {
      kind: 'banner',
      tone: 'info',
      title: 'Known limitations',
      parts: [
        'Custom models have the following limitations; review them before configuring.',
      ],
    },
    {
      kind: 'ul',
      items: [
        [
          '"Override OpenAI Base URL" is a global setting. Once enabled it applies to every API key in Cursor, including the Anthropic / GPT keys used by Cursor built-in models.',
        ],
        [
          'Cursor Tab completions are powered by Cursor official models. A custom API key does not take over Tab; it only applies to Chat, Composer and Edit.',
        ],
        [
          'Custom models require a Cursor Pro subscription. Free plans show "does not work with your current plan or api key".',
        ],
      ],
    },
    { kind: 'h2', id: 'setup', text: 'Setup' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Open model settings',
          parts: ['Cursor → Settings → Models, then expand "API Keys".'],
        },
        {
          title: 'Enable Override OpenAI Base URL',
          parts: [
            'Check "Override OpenAI Base URL" and enter ',
            { code: '%SERVER%/v1' },
            ' in the field below.',
          ],
        },
        {
          title: 'Add and enable the OpenAI API key',
          parts: [
            'Enter a token starting with ',
            { code: 'sk-' },
            ' in the OpenAI API Key field, click the button on the right, then click "Enable OpenAI API Key" in the dialog to verify it.',
          ],
        },
        {
          title: 'Add a custom model',
          parts: [
            'Go to Models → "View All Models" → "Add Custom Model" and enter the model ID (for example ',
            { code: 'claude-sonnet-4-20250514' },
            ' or ',
            { code: 'gpt-4o' },
            '). Use the exact model ID supported by the platform; IDs are case-sensitive. Enable it after adding.',
          ],
        },
        {
          title: 'Select and use it in Chat',
          parts: [
            'Pick the model you just added in the chat model selector. If a model returns no content, change "Network" to HTTP/1.0 in Cursor settings and retry.',
          ],
        },
      ],
    },
    {
      kind: 'kv',
      rows: [
        [
          'Base URL',
          [{ code: '%SERVER%/v1' }, ' (use it for Override OpenAI Base URL)'],
        ],
        [
          'API Key',
          [
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            ', created under ',
            { text: 'API Keys', to: '/keys' },
          ],
        ],
        [
          'Model',
          [{ code: 'claude-sonnet-4-20250514' }, ' / ', { code: 'gpt-4o' }],
        ],
      ],
    },
  ],
}

const trae: DocsPage = {
  title: 'TRAE',
  tag: 'IDE',
  blocks: [
    {
      kind: 'p',
      parts: [
        'An AI-native IDE from ByteDance. Beyond built-in models, TRAE lets you add custom OpenAI-compatible providers with an API key.',
      ],
    },
    { kind: 'h2', id: 'setup', text: 'Setup' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Install TRAE',
          parts: [
            'Visit the ',
            { text: 'TRAE website', href: 'https://www.trae.cn/' },
            ' to download and finish the initial setup and sign-in.',
          ],
        },
        {
          title: 'Open model settings',
          parts: [
            'Click the "Settings" icon in the top-right corner of the AI chat panel, then open the "Models" tab.',
          ],
        },
        {
          title: 'Add a custom model',
          parts: [
            'Click "+ Add Model" and choose "OpenAI" (or "OpenAI Compatible") as the provider type, then fill in the values below.',
          ],
        },
      ],
    },
    {
      kind: 'kv',
      rows: [
        ['Provider name', ['Any name, for example New API']],
        ['API Endpoint / Base URL', [{ code: '%SERVER%/v1' }]],
        [
          'API Key',
          [
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            ', created under ',
            { text: 'API Keys', to: '/keys' },
          ],
        ],
        [
          'Model name',
          [{ code: 'claude-sonnet-4-20250514' }, ' / ', { code: 'gpt-4o' }],
        ],
      ],
    },
    {
      kind: 'p',
      parts: [
        'TRAE validates the key when you add the model. If validation fails, the error message helps you troubleshoot.',
      ],
    },
  ],
}

const continuePage: DocsPage = {
  title: 'Continue',
  tag: 'VS Code / JetBrains',
  blocks: [
    {
      kind: 'p',
      parts: [
        'An open-source AI code assistant extension for VS Code and JetBrains.',
      ],
    },
    { kind: 'h2', id: 'setup', text: 'Setup' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Install the extension',
          parts: [
            'Search for "Continue" in the VS Code Marketplace (or the JetBrains plugin marketplace) and install it.',
          ],
        },
        {
          title: 'Edit the config file',
          parts: [
            'Open ',
            { code: '~/.continue/config.json' },
            ' and add the configuration below.',
          ],
        },
        {
          title: 'Use it',
          parts: [
            'Press ',
            { code: 'Ctrl+L' },
            ' / ',
            { code: 'Cmd+L' },
            ' to open the chat panel and select a model.',
          ],
        },
      ],
    },
    {
      kind: 'code',
      lang: 'json',
      code: `{
  "models": [
    {
      "title": "GPT-4o",
      "provider": "openai",
      "model": "gpt-4o",
      "apiBase": "%SERVER%/v1",
      "apiKey": "sk-xxxxxxxxxxxxxxxx"
    },
    {
      "title": "Claude Sonnet 4",
      "provider": "openai",
      "model": "claude-sonnet-4-20250514",
      "apiBase": "%SERVER%/v1",
      "apiKey": "sk-xxxxxxxxxxxxxxxx"
    }
  ]
}`,
    },
    {
      kind: 'p',
      parts: [
        'Set apiBase to ',
        { code: '%SERVER%/v1' },
        ' for every entry; create the apiKey under ',
        { text: 'API Keys', to: '/keys' },
        '.',
      ],
    },
  ],
}

const cline: DocsPage = {
  title: 'Cline',
  tag: 'VS Code',
  blocks: [
    {
      kind: 'p',
      parts: [
        'An autonomous AI coding agent extension that can read and write files and run commands. Use version 3.47.0 or later, and restart both the extension and VS Code after upgrading.',
      ],
    },
    {
      kind: 'banner',
      tone: 'warn',
      title: 'Clear conflicting environment variables first',
      parts: [
        { code: 'ANTHROPIC_AUTH_TOKEN' },
        ' · ',
        { code: 'ANTHROPIC_BASE_URL' },
        ' should be cleared if they are already set.',
      ],
    },
    { kind: 'h2', id: 'setup', text: 'Setup' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Install the extension',
          parts: [
            'VS Code → Extensions → search "Cline" → Install, then restart VS Code.',
          ],
        },
        {
          title: 'Open the Cline settings panel',
          parts: [
            'Click the Cline icon in the sidebar → "Use your own API key".',
          ],
        },
        {
          title: 'Choose a provider and enter the platform details',
          parts: [
            'Set API Provider to "OpenAI Compatible" and fill in the values below.',
          ],
        },
      ],
    },
    {
      kind: 'kv',
      rows: [
        ['API Provider', ['OpenAI Compatible']],
        ['Base URL', [{ code: '%SERVER%/v1' }]],
        [
          'API Key',
          [
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            ', created under ',
            { text: 'API Keys', to: '/keys' },
          ],
        ],
        [
          'Model ID',
          [{ code: 'claude-sonnet-4-20250514' }, ' or ', { code: 'gpt-4o' }],
        ],
      ],
    },
    {
      kind: 'p',
      parts: [
        'Click Done in the top-right corner to save. In Auto-approve, enabling Edit lets Cline apply code changes automatically.',
      ],
    },
  ],
}

const kiloCode: DocsPage = {
  title: 'Kilo Code',
  tag: 'VS Code',
  blocks: [
    {
      kind: 'p',
      parts: [
        'Kilo Code is an AI coding extension for VS Code with a setup flow similar to Cline.',
      ],
    },
    {
      kind: 'banner',
      tone: 'warn',
      title: 'Clear conflicting environment variables first',
      parts: [
        { code: 'ANTHROPIC_AUTH_TOKEN' },
        ' · ',
        { code: 'ANTHROPIC_BASE_URL' },
        ' should be cleared if they are already set.',
      ],
    },
    { kind: 'h2', id: 'setup', text: 'Setup' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Install the extension',
          parts: [
            'VS Code → Extensions → search "Kilo Code" → Install, then restart VS Code.',
          ],
        },
        {
          title: 'Open the Settings panel',
          parts: ['Click the Settings button in the Kilo Code sidebar.'],
        },
        {
          title: 'Enter the platform API details',
          parts: [
            'Set API Provider to "OpenAI Compatible" and fill in the values below.',
          ],
        },
      ],
    },
    {
      kind: 'kv',
      rows: [
        ['API Provider', ['OpenAI Compatible']],
        ['Base URL', [{ code: '%SERVER%/v1' }]],
        [
          'API Key',
          [
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            ', created under ',
            { text: 'API Keys', to: '/keys' },
          ],
        ],
        [
          'Model',
          [
            { code: 'claude-sonnet-4-20250514' },
            ' or any other model the platform supports',
          ],
        ],
      ],
    },
    {
      kind: 'p',
      parts: [
        'Click Save and then Done in the top-right corner to start chatting in Kilo Code.',
      ],
    },
  ],
}

const desktop: DocsPage = {
  title: 'Desktop Clients',
  tag: 'Desktop',
  blocks: [
    {
      kind: 'p',
      parts: [
        'These desktop clients all support the OpenAI-compatible API and share a similar setup flow.',
      ],
    },
    { kind: 'h2', id: 'clients', text: 'Client setup' },
    { kind: 'h3', id: 'cherry-studio', text: 'Cherry Studio' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Open settings',
          parts: ['Click Settings in the bottom-left corner → Model Services.'],
        },
        {
          title: 'Add a provider',
          parts: ['Click "Add Provider" and choose "OpenAI API Compatible".'],
        },
        {
          title: 'Fill in the configuration',
          parts: ['Enter the name, API URL and API key from the table below.'],
        },
        {
          title: 'Fetch the model list',
          parts: [
            'Click "Fetch Models" to load the available models automatically, then select one to start chatting.',
          ],
        },
      ],
    },
    {
      kind: 'kv',
      rows: [
        ['Name', ['Any name, for example New API']],
        ['API URL', [{ code: '%SERVER%/v1' }]],
        [
          'API Key',
          [
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            ', created under ',
            { text: 'API Keys', to: '/keys' },
          ],
        ],
      ],
    },
    { kind: 'h3', id: 'chatbox', text: 'ChatBox' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Open settings',
          parts: [
            'Click Settings in the bottom-left corner → AI Model Provider.',
          ],
        },
        {
          title: 'Select OpenAI API',
          parts: ['Choose "OpenAI API" and fill in the values below.'],
        },
        {
          title: 'Save and use it',
          parts: ['Click Save and return to the chat page.'],
        },
      ],
    },
    {
      kind: 'kv',
      rows: [
        ['API Host', [{ code: '%SERVER%/v1' }]],
        [
          'API Key',
          [
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            ', created under ',
            { text: 'API Keys', to: '/keys' },
          ],
        ],
        ['Model', [{ code: 'gpt-4o' }]],
      ],
    },
    { kind: 'h3', id: 'nextchat', text: 'NextChat' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Open settings',
          parts: ['Click the settings icon in the bottom-left corner.'],
        },
        {
          title: 'Fill in the configuration',
          parts: [
            'Enter the endpoint, API key and custom model names from the table below.',
          ],
        },
        {
          title: 'Use it',
          parts: [
            'Return to the chat page and switch models in the model selector.',
          ],
        },
      ],
    },
    {
      kind: 'kv',
      rows: [
        ['Endpoint', [{ code: '%SERVER%' }]],
        [
          'API Key',
          [
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            ', created under ',
            { text: 'API Keys', to: '/keys' },
          ],
        ],
        ['Custom model names', [{ code: 'gpt-4o,claude-sonnet-4-20250514' }]],
      ],
    },
  ],
}

export const pagesTools2: Record<string, DocsPage> = {
  'tools/cursor': cursor,
  'tools/trae': trae,
  'tools/continue': continuePage,
  'tools/cline': cline,
  'tools/kilo-code': kiloCode,
  'tools/desktop': desktop,
}
