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

const claudeCode: DocsPage = {
  title: 'Claude Code',
  tag: 'CLI',
  blocks: [
    {
      kind: 'p',
      parts: [
        'Anthropic 官方 AI 编程助手。本平台兼容 Anthropic API，配置完成后可使用平台支持的所有模型（含 Claude / GPT / Gemini 等通过 Anthropic 协议访问）。',
      ],
    },
    {
      kind: 'banner',
      tone: 'warn',
      title: '使用前请清除冲突的环境变量',
      parts: [
        '环境变量优先级高于配置文件。请先确保以下变量未被设置（若曾在 ',
        { code: '~/.bashrc' },
        ' / ',
        { code: '~/.zshrc' },
        ' 中永久导出，需同步删除对应行）：',
        { code: 'ANTHROPIC_AUTH_TOKEN' },
        ' · ',
        { code: 'ANTHROPIC_API_KEY' },
        ' · ',
        { code: 'ANTHROPIC_BASE_URL' },
      ],
    },
    {
      kind: 'code',
      lang: 'bash',
      code: 'unset ANTHROPIC_AUTH_TOKEN ANTHROPIC_API_KEY ANTHROPIC_BASE_URL',
    },
    { kind: 'h2', id: 'setup', text: '安装与配置' },
    {
      kind: 'steps',
      steps: [
        {
          title: '安装 Claude Code',
          parts: [
            '参考 ',
            {
              text: 'Claude Code 官方安装文档',
              href: 'https://docs.claude.com/en/docs/claude-code/setup',
            },
            ' 完成基础安装。',
          ],
        },
        {
          title: '编辑 ~/.claude/settings.json',
          parts: [
            'Windows 路径：',
            { code: '%USERPROFILE%\\.claude\\settings.json' },
            '。写入下列配置：',
          ],
          code: {
            lang: 'json',
            code: `{
  "env": {
    "ANTHROPIC_BASE_URL": "%SERVER%",
    "ANTHROPIC_AUTH_TOKEN": "sk-xxxxxxxxxxxxxxxx",
    "API_TIMEOUT_MS": "3000000",
    "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1",
    "ANTHROPIC_MODEL": "claude-sonnet-4-20250514",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "claude-sonnet-4-20250514",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "claude-opus-4-7",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "claude-haiku-4-5-20251001"
  }
}`,
          },
        },
        {
          title: '编辑 ~/.claude.json 跳过登录引导',
          parts: [
            'Windows 路径：',
            { code: '%USERPROFILE%\\.claude.json' },
            '。写入下列配置：',
          ],
          code: {
            lang: 'json',
            code: `{
  "hasCompletedOnboarding": true
}`,
          },
        },
        {
          title: '启动并验证',
          parts: [
            '在工作目录执行 ',
            { code: 'claude' },
            '，选择「信任此文件夹」(Trust This Folder) 即可开始使用。在 TUI 中输入 ',
            { code: '/status' },
            ' 和 ',
            { code: '/model' },
            ' 验证：',
          ],
          code: {
            lang: 'text',
            code: `/status   # 检查 ANTHROPIC_BASE_URL 指向本平台
/model    # 显示当前模型`,
          },
        },
      ],
    },
    {
      kind: 'ul',
      items: [
        [{ code: 'ANTHROPIC_BASE_URL' }, ' — 指向本平台 API 中转地址'],
        [
          { code: 'ANTHROPIC_AUTH_TOKEN' },
          ' — 在 ',
          { text: '令牌管理', to: '/keys' },
          ' 中创建的密钥（以 sk- 开头）',
        ],
        [
          { code: 'API_TIMEOUT_MS' },
          ' — 请求超时（毫秒），建议设大以支持长时任务',
        ],
        [
          { code: 'CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC' },
          ' — 禁用非必要流量，减少额外请求',
        ],
        [
          { code: 'ANTHROPIC_MODEL' },
          ' 及 ',
          { code: 'ANTHROPIC_DEFAULT_*_MODEL' },
          ' — 替换为本平台支持的模型，可在 ',
          { text: '模型广场', to: '/pricing' },
          ' 查看完整列表',
        ],
      ],
    },
    { kind: 'h2', id: 'vscode', text: '在 VS Code 插件中使用 Claude Code' },
    {
      kind: 'p',
      parts: [
        '在 VS Code 扩展市场搜索并安装 "Claude Code for VS Code"，然后通过插件设置写入与上方相同的环境变量：',
      ],
    },
    {
      kind: 'code',
      lang: 'json',
      code: `{
  "claudeCode.preferredLocation": "panel",
  "claudeCode.selectedModel": "claude-sonnet-4-20250514",
  "claudeCode.environmentVariables": [
    { "name": "ANTHROPIC_BASE_URL", "value": "%SERVER%" },
    { "name": "ANTHROPIC_AUTH_TOKEN", "value": "sk-xxxxxxxxxxxxxxxx" },
    { "name": "API_TIMEOUT_MS", "value": "3000000" },
    { "name": "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC", "value": "1" },
    { "name": "ANTHROPIC_MODEL", "value": "claude-sonnet-4-20250514" }
  ]
}`,
    },
  ],
}

const codex: DocsPage = {
  title: 'Codex (OpenAI)',
  tag: 'CLI',
  blocks: [
    {
      kind: 'p',
      parts: [
        'OpenAI 官方 AI 编程代理，支持 GPT 系列与 o 系列模型。本平台 OpenAI 协议入口为 ',
        { code: '%SERVER%/v1' },
        '。',
      ],
    },
    { kind: 'h2', id: 'setup', text: '配置步骤' },
    {
      kind: 'steps',
      steps: [
        {
          title: '编辑配置文件 ~/.codex/config.toml',
          parts: [
            '添加自定义 model_provider 与 profile（文件不存在请新建），写入下方第 1 段配置。',
            { code: 'model' },
            ' 可替换为本平台支持的任意 OpenAI 协议模型；',
            { code: 'wire_api' },
            ' 使用 ',
            { code: 'responses' },
            ' 协议以匹配 Codex CLI 的原生事件流。',
          ],
        },
        {
          title: '导出 API Key 环境变量',
          parts: [
            { code: 'env_key' },
            ' 指向的环境变量值即为本平台令牌，可写入 ',
            { code: '~/.bashrc' },
            ' / ',
            { code: '~/.zshrc' },
            ' 持久化（命令见下方第 2 段）。',
          ],
        },
        {
          title: '启动 Codex CLI',
          parts: [
            '使用上面定义的 profile 启动，或通过 ',
            { code: '-c' },
            ' 临时指定 provider（命令见下方第 3 段）。',
          ],
        },
      ],
    },
    {
      kind: 'code',
      lang: 'toml',
      code: `[model_providers.newapi]
name = "New API"
base_url = "%SERVER%/v1"
env_key = "NEWAPI_API_KEY"
wire_api = "responses"
requires_openai_auth = false
request_max_retries = 4
stream_max_retries = 10
stream_idle_timeout_ms = 300000

[profiles.newapi]
model = "gpt-5-codex"
model_provider = "newapi"`,
    },
    {
      kind: 'p',
      parts: [
        '其中的 ',
        { code: 'newapi' },
        ' 只是示例标识，可自行替换，但 ',
        { code: 'profiles' },
        ' 里的 ',
        { code: 'model_provider' },
        ' 必须与它保持一致。',
      ],
    },
    {
      kind: 'code',
      lang: 'bash',
      code: 'export NEWAPI_API_KEY="sk-xxxxxxxxxxxxxxxx"',
    },
    {
      kind: 'code',
      lang: 'bash',
      code: `# 使用 profile 启动（推荐）
codex --profile newapi

# 或临时指定 provider 与模型
codex -c model_provider='"newapi"' -c model='"gpt-5-codex"'`,
    },
    {
      kind: 'banner',
      tone: 'info',
      title: '令牌从哪里来？',
      parts: [
        '在 ',
        { text: '令牌管理', to: '/keys' },
        ' 创建以 sk- 开头的令牌，填入 ',
        { code: 'env_key' },
        ' 对应的环境变量 ',
        { code: 'NEWAPI_API_KEY' },
        '。',
      ],
    },
  ],
}

const opencode: DocsPage = {
  title: 'OpenCode',
  tag: 'CLI',
  blocks: [
    {
      kind: 'p',
      parts: [
        '开源终端 AI 编程代理，支持自定义 Provider。本平台兼容 Anthropic 协议，可作为 OpenCode 的自定义 Provider 接入。',
      ],
    },
    { kind: 'h2', id: 'setup', text: '配置步骤' },
    {
      kind: 'steps',
      steps: [
        {
          title: '安装 OpenCode',
          parts: ['使用安装脚本或 npm（命令见下方第 1 段）。'],
        },
        {
          title: '编辑配置 ~/.config/opencode/opencode.json',
          parts: [
            '通过 Anthropic SDK Provider 接入本平台（配置见下方第 2 段）。',
          ],
        },
        {
          title: '启动并选择模型',
          parts: [
            '在项目目录运行 ',
            { code: 'opencode' },
            '，启动后输入 ',
            { code: '/models' },
            ' 选择刚配置的模型即可使用。',
          ],
        },
      ],
    },
    {
      kind: 'code',
      lang: 'bash',
      code: `# 脚本安装
curl -fsSL https://opencode.ai/install | bash

# 或使用 npm
npm i -g opencode-ai`,
    },
    {
      kind: 'code',
      lang: 'json',
      code: `{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "newapi": {
      "npm": "@ai-sdk/anthropic",
      "options": {
        "baseURL": "%SERVER%",
        "apiKey": "sk-xxxxxxxxxxxxxxxx"
      },
      "models": {
        "claude-sonnet-4-20250514": { "name": "Claude Sonnet 4" },
        "claude-opus-4-7": { "name": "Claude Opus 4.7" }
      }
    }
  }
}`,
    },
    {
      kind: 'p',
      parts: [
        'provider 名称 ',
        { code: 'newapi' },
        ' 可自定义；',
        { code: 'models' },
        ' 中列出的模型会出现在 ',
        { code: '/models' },
        ' 列表里，可按需增删。',
      ],
    },
  ],
}

const openclaw: DocsPage = {
  title: 'OpenClaw',
  tag: 'CLI',
  blocks: [
    {
      kind: 'p',
      parts: [
        'OpenClaw 通过 Gateway 接入第三方模型服务，本平台可作为 OpenAI 兼容 Provider 接入。',
      ],
    },
    { kind: 'h2', id: 'install', text: '安装 OpenClaw' },
    { kind: 'p', parts: ['使用对应平台的安装脚本：'] },
    {
      kind: 'codes',
      blocks: [
        {
          label: 'macOS / Linux',
          lang: 'bash',
          code: 'curl -fsSL https://openclaw.bot/install.sh | bash',
        },
        {
          label: 'Windows',
          lang: 'powershell',
          code: 'iwr -useb https://openclaw.ai/install.ps1 | iex',
        },
      ],
    },
    { kind: 'h2', id: 'configure', text: '配置步骤' },
    {
      kind: 'steps',
      steps: [
        {
          title: '启动配置向导',
          parts: [
            '运行 ',
            { code: 'openclaw configure' },
            '，依次选择：Gateway → ',
            { code: 'Local (this machine)' },
            '；Sections to configure → ',
            { code: 'Model' },
            '；Model/auth provider → ',
            { code: 'OpenAI Compatible' },
            '（或 Custom Provider）；Auth method → ',
            { code: 'API Key' },
            '。',
          ],
        },
        {
          title: '填写本平台 API 信息',
          parts: [
            'Base URL 填 ',
            { code: '%SERVER%/v1' },
            '，API Key 填 ',
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            '，Default Model 填 ',
            { code: 'gpt-4o' },
            ' 或其他平台支持的模型。',
          ],
        },
        {
          title: '验证',
          parts: [
            '执行 ',
            { code: 'openclaw tui' },
            '，能正常对话即配置成功。',
          ],
        },
      ],
    },
    {
      kind: 'banner',
      tone: 'info',
      title: '令牌从哪里来？',
      parts: [
        '在 ',
        { text: '令牌管理', to: '/keys' },
        ' 创建以 sk- 开头的令牌，粘贴到向导的 API Key 一栏。',
      ],
    },
  ],
}

export const pagesTools1: Record<string, DocsPage> = {
  'tools/claude-code': claudeCode,
  'tools/codex': codex,
  'tools/opencode': opencode,
  'tools/openclaw': openclaw,
}
