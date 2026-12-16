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
        'AI 代码编辑器，内置 Chat / Composer / Edit。本平台以 OpenAI 兼容协议接入 Cursor 自定义模型。',
      ],
    },
    {
      kind: 'banner',
      tone: 'warn',
      title: '使用前请清除冲突的环境变量',
      parts: [
        { code: 'OPENAI_API_KEY' },
        ' · ',
        { code: 'OPENAI_BASE_URL' },
        ' 若已设置，可能影响 Cursor 的 API 调用，请先清除。',
      ],
    },
    {
      kind: 'banner',
      tone: 'info',
      title: '已知限制',
      parts: ['自定义模型存在以下限制，配置前请先确认。'],
    },
    {
      kind: 'ul',
      items: [
        [
          '「Override OpenAI Base URL」是全局设置，开启后会作用于 Cursor 内所有 API Key（包括 Cursor 自带模型使用的 Anthropic / GPT Key）。',
        ],
        [
          'Cursor Tab 自动补全由 Cursor 官方模型驱动，自定义 API Key 不会接管 Tab，仅在 Chat / Composer / Edit 中生效。',
        ],
        [
          '自定义模型仅 Cursor Pro 订阅可用，免费版会提示 “does not work with your current plan or api key”。',
        ],
      ],
    },
    { kind: 'h2', id: 'setup', text: '配置步骤' },
    {
      kind: 'steps',
      steps: [
        {
          title: '打开模型设置',
          parts: ['Cursor → Settings → Models，展开 “API Keys” 部分。'],
        },
        {
          title: '启用 Override OpenAI Base URL',
          parts: [
            '勾选 “Override OpenAI Base URL”，在下方输入框填入 ',
            { code: '%SERVER%/v1' },
            '。',
          ],
        },
        {
          title: '填写并启用 OpenAI API Key',
          parts: [
            '在 OpenAI API Key 输入框填入以 ',
            { code: 'sk-' },
            ' 开头的令牌，点击右侧按钮，在弹窗中点击 “Enable OpenAI API Key” 完成验证。',
          ],
        },
        {
          title: '添加自定义模型',
          parts: [
            'Models 板块 → “View All Models” → “Add Custom Model”，输入想使用的模型名（如 ',
            { code: 'claude-sonnet-4-20250514' },
            '、',
            { code: 'gpt-4o' },
            '），严格按平台支持的模型 ID 填写（注意大小写）。添加后点击启用。',
          ],
        },
        {
          title: '在 Chat 中选择并使用',
          parts: [
            '在聊天面板的模型选择器中选择刚添加的模型。如出现模型无返回内容，可在 Cursor 设置中将 “Network” 改为 HTTP/1.0 后重试。',
          ],
        },
      ],
    },
    {
      kind: 'kv',
      rows: [
        [
          'Base URL',
          [{ code: '%SERVER%/v1' }, '（填入 Override OpenAI Base URL）'],
        ],
        [
          'API Key',
          [
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            '，在 ',
            { text: '令牌管理', to: '/keys' },
            ' 创建',
          ],
        ],
        [
          '模型名',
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
        '字节跳动出品的 AI 原生 IDE。除内置模型外，TRAE 支持通过 API Key 接入自定义 OpenAI 兼容服务商。',
      ],
    },
    { kind: 'h2', id: 'setup', text: '配置步骤' },
    {
      kind: 'steps',
      steps: [
        {
          title: '安装 TRAE',
          parts: [
            '访问 ',
            { text: 'TRAE 官网', href: 'https://www.trae.cn/' },
            ' 下载并完成初始设置与登录。',
          ],
        },
        {
          title: '打开模型设置',
          parts: ['在 AI 对话框右上角点击“设置”图标，进入“模型”页签。'],
        },
        {
          title: '添加自定义模型',
          parts: [
            '点击“+ 添加模型”，服务商类型选择 “OpenAI”（或 “OpenAI 兼容”），按下表填写配置。',
          ],
        },
      ],
    },
    {
      kind: 'kv',
      rows: [
        ['服务商名称', ['任意名称，如 New API']],
        ['API Endpoint / Base URL', [{ code: '%SERVER%/v1' }]],
        [
          'API Key',
          [
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            '，在 ',
            { text: '令牌管理', to: '/keys' },
            ' 创建',
          ],
        ],
        [
          '模型名',
          [{ code: 'claude-sonnet-4-20250514' }, ' / ', { code: 'gpt-4o' }],
        ],
      ],
    },
    {
      kind: 'p',
      parts: [
        'TRAE 在添加时会调用接口校验密钥有效性，若失败将显示错误信息，可据此排查。',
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
      parts: ['开源 AI 代码助手插件，支持 VS Code 和 JetBrains。'],
    },
    { kind: 'h2', id: 'setup', text: '配置步骤' },
    {
      kind: 'steps',
      steps: [
        {
          title: '安装插件',
          parts: [
            '在 VS Code 扩展市场（JetBrains 在插件市场）搜索 “Continue” 并安装。',
          ],
        },
        {
          title: '编辑配置文件',
          parts: [
            '打开 ',
            { code: '~/.continue/config.json' },
            '，写入下方配置。',
          ],
        },
        {
          title: '使用',
          parts: [
            '按 ',
            { code: 'Ctrl+L' },
            ' / ',
            { code: 'Cmd+L' },
            ' 打开对话面板，选择模型即可。',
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
        '配置中的 apiBase 统一填 ',
        { code: '%SERVER%/v1' },
        '，apiKey 在 ',
        { text: '令牌管理', to: '/keys' },
        ' 中创建。',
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
        '自主 AI 编程代理插件，可自动读写文件、执行命令。建议升级到 3.47.0 或更高版本，并在升级后重启插件与 VS Code。',
      ],
    },
    {
      kind: 'banner',
      tone: 'warn',
      title: '使用前请清除冲突的环境变量',
      parts: [
        { code: 'ANTHROPIC_AUTH_TOKEN' },
        ' · ',
        { code: 'ANTHROPIC_BASE_URL' },
        ' 若已设置请先清除。',
      ],
    },
    { kind: 'h2', id: 'setup', text: '配置步骤' },
    {
      kind: 'steps',
      steps: [
        {
          title: '安装插件',
          parts: [
            'VS Code → 扩展 → 搜索 “Cline” → Install，安装完成后重启 VS Code。',
          ],
        },
        {
          title: '打开 Cline 配置面板',
          parts: [
            '点击侧边栏 Cline 图标 → “Use your own API key” 进入参数配置。',
          ],
        },
        {
          title: '选择 Provider 并填写本平台信息',
          parts: ['API Provider 选择 “OpenAI Compatible”，按下表填写。'],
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
            '，在 ',
            { text: '令牌管理', to: '/keys' },
            ' 创建',
          ],
        ],
        [
          'Model ID',
          [{ code: 'claude-sonnet-4-20250514' }, ' 或 ', { code: 'gpt-4o' }],
        ],
      ],
    },
    {
      kind: 'p',
      parts: [
        '完成后点击右上角 Done 保存。建议在 Auto-approve 中勾选 Edit，以便 Cline 自动应用代码改动。',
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
      parts: ['Kilo Code 是 VS Code 中的 AI 编程插件，配置流程与 Cline 类似。'],
    },
    {
      kind: 'banner',
      tone: 'warn',
      title: '使用前请清除冲突的环境变量',
      parts: [
        { code: 'ANTHROPIC_AUTH_TOKEN' },
        ' · ',
        { code: 'ANTHROPIC_BASE_URL' },
        ' 若已设置请先清除。',
      ],
    },
    { kind: 'h2', id: 'setup', text: '配置步骤' },
    {
      kind: 'steps',
      steps: [
        {
          title: '安装插件',
          parts: [
            'VS Code → 扩展 → 搜索 “Kilo Code” → Install，安装完成后重启 VS Code。',
          ],
        },
        {
          title: '打开 Settings 配置面板',
          parts: ['点击 Kilo Code 侧栏的 Settings 按钮进入参数配置。'],
        },
        {
          title: '填写本平台 API 信息',
          parts: ['API Provider 选择 “OpenAI Compatible”，按下表填写。'],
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
            '，在 ',
            { text: '令牌管理', to: '/keys' },
            ' 创建',
          ],
        ],
        [
          'Model',
          [{ code: 'claude-sonnet-4-20250514' }, ' 或其他平台支持的模型'],
        ],
      ],
    },
    {
      kind: 'p',
      parts: [
        '依次点击右上角 Save 与 Done 保存配置，即可在 Kilo Code 中开始对话。',
      ],
    },
  ],
}

const desktop: DocsPage = {
  title: '桌面客户端',
  tag: '多个客户端',
  blocks: [
    {
      kind: 'p',
      parts: ['以下客户端均支持 OpenAI API 兼容格式，配置流程类似。'],
    },
    { kind: 'h2', id: 'clients', text: '客户端配置' },
    { kind: 'h3', id: 'cherry-studio', text: 'Cherry Studio' },
    {
      kind: 'steps',
      steps: [
        {
          title: '打开设置',
          parts: ['点击左下角设置 → 模型服务。'],
        },
        {
          title: '添加服务商',
          parts: ['点击“添加服务商”，选择“OpenAI API 兼容”。'],
        },
        {
          title: '填写配置',
          parts: ['按下表填写名称、API URL 与 API Key。'],
        },
        {
          title: '获取模型列表',
          parts: [
            '点击“获取模型列表”按钮自动拉取可用模型，选择模型后即可开始对话。',
          ],
        },
      ],
    },
    {
      kind: 'kv',
      rows: [
        ['名称', ['任意名称，如 New API']],
        ['API URL', [{ code: '%SERVER%/v1' }]],
        [
          'API Key',
          [
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            '，在 ',
            { text: '令牌管理', to: '/keys' },
            ' 创建',
          ],
        ],
      ],
    },
    { kind: 'h3', id: 'chatbox', text: 'ChatBox' },
    {
      kind: 'steps',
      steps: [
        {
          title: '打开设置',
          parts: ['点击左下角设置 → AI 模型提供商。'],
        },
        {
          title: '选择 OpenAI API',
          parts: ['选择 “OpenAI API”，按下表填写配置。'],
        },
        {
          title: '保存并使用',
          parts: ['点击保存，返回对话页面即可使用。'],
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
            '，在 ',
            { text: '令牌管理', to: '/keys' },
            ' 创建',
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
          title: '打开设置',
          parts: ['点击左下角设置图标。'],
        },
        {
          title: '填写配置',
          parts: ['按下表填写接口地址、API Key 与自定义模型名。'],
        },
        {
          title: '使用',
          parts: ['返回对话页面，在模型选择器中切换模型。'],
        },
      ],
    },
    {
      kind: 'kv',
      rows: [
        ['接口地址', [{ code: '%SERVER%' }]],
        [
          'API Key',
          [
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            '，在 ',
            { text: '令牌管理', to: '/keys' },
            ' 创建',
          ],
        ],
        ['自定义模型名', [{ code: 'gpt-4o,claude-sonnet-4-20250514' }]],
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
