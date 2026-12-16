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
        "Anthropic's official AI coding assistant. This platform is compatible with the Anthropic API, so once configured you can use every model it offers, including Claude, GPT and Gemini over the Anthropic protocol.",
      ],
    },
    {
      kind: 'banner',
      tone: 'warn',
      title: 'Clear conflicting environment variables first',
      parts: [
        'Environment variables override the settings file. Make sure the following are not set. If you exported them permanently in ',
        { code: '~/.bashrc' },
        ' or ',
        { code: '~/.zshrc' },
        ', remove those lines as well: ',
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
    { kind: 'h2', id: 'setup', text: 'Install and configure' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Install Claude Code',
          parts: [
            'Follow the ',
            {
              text: 'official setup guide',
              href: 'https://docs.claude.com/en/docs/claude-code/setup',
            },
            ' to finish the base installation.',
          ],
        },
        {
          title: 'Edit ~/.claude/settings.json',
          parts: [
            'On Windows: ',
            { code: '%USERPROFILE%\\.claude\\settings.json' },
            '. Use this configuration:',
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
          title: 'Edit ~/.claude.json to skip onboarding',
          parts: [
            'On Windows: ',
            { code: '%USERPROFILE%\\.claude.json' },
            '. Use this configuration:',
          ],
          code: {
            lang: 'json',
            code: `{
  "hasCompletedOnboarding": true
}`,
          },
        },
        {
          title: 'Start and verify',
          parts: [
            'Run ',
            { code: 'claude' },
            ' in your working directory and choose "Trust This Folder". Then type ',
            { code: '/status' },
            ' and ',
            { code: '/model' },
            ' in the TUI to verify the setup:',
          ],
          code: {
            lang: 'text',
            code: `/status   # confirm ANTHROPIC_BASE_URL points here
/model    # show the current model`,
          },
        },
      ],
    },
    {
      kind: 'ul',
      items: [
        [
          { code: 'ANTHROPIC_BASE_URL' },
          " — this platform's API gateway address",
        ],
        [
          { code: 'ANTHROPIC_AUTH_TOKEN' },
          ' — a key created under ',
          { text: 'API Keys', to: '/keys' },
          ' (starts with sk-)',
        ],
        [
          { code: 'API_TIMEOUT_MS' },
          ' — request timeout in milliseconds; use a large value for long-running tasks',
        ],
        [
          { code: 'CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC' },
          ' — disables non-essential traffic and extra requests',
        ],
        [
          { code: 'ANTHROPIC_MODEL' },
          ' and ',
          { code: 'ANTHROPIC_DEFAULT_*_MODEL' },
          ' — replace with models this platform supports; see ',
          { text: 'Models', to: '/pricing' },
          ' for the full list',
        ],
      ],
    },
    { kind: 'h2', id: 'vscode', text: 'Use Claude Code in VS Code' },
    {
      kind: 'p',
      parts: [
        'Search for "Claude Code for VS Code" in the VS Code Marketplace and install it, then add the same environment variables in the extension settings:',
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
        "OpenAI's official AI coding agent, supporting the GPT and o-series models. This platform's OpenAI-compatible endpoint is ",
        { code: '%SERVER%/v1' },
        '.',
      ],
    },
    { kind: 'h2', id: 'setup', text: 'Configuration' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Edit ~/.codex/config.toml',
          parts: [
            'Add a custom model_provider and profile (create the file if it does not exist) using the first block below. Replace ',
            { code: 'model' },
            ' with any OpenAI-protocol model this platform supports; ',
            { code: 'wire_api' },
            ' uses ',
            { code: 'responses' },
            " to match Codex CLI's native event stream.",
          ],
        },
        {
          title: 'Export the API key',
          parts: [
            'The variable named by ',
            { code: 'env_key' },
            ' holds your platform token. Add the export line to ',
            { code: '~/.bashrc' },
            ' or ',
            { code: '~/.zshrc' },
            ' to persist it (second block below).',
          ],
        },
        {
          title: 'Launch Codex CLI',
          parts: [
            'Start with the profile defined above, or pass the provider inline with ',
            { code: '-c' },
            ' (third block below).',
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
        { code: 'newapi' },
        ' is just an example identifier. You can rename it, as long as ',
        { code: 'model_provider' },
        ' in the profile matches.',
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
      code: `# Launch with the profile (recommended)
codex --profile newapi

# Or pass the provider and model inline
codex -c model_provider='"newapi"' -c model='"gpt-5-codex"'`,
    },
    {
      kind: 'banner',
      tone: 'info',
      title: 'Where do I get a token?',
      parts: [
        'Create a token starting with sk- under ',
        { text: 'API Keys', to: '/keys' },
        ', then set it as ',
        { code: 'NEWAPI_API_KEY' },
        ', the variable named by ',
        { code: 'env_key' },
        '.',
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
        'An open-source terminal AI coding agent with custom provider support. This platform speaks the Anthropic protocol, so you can add it as a custom provider.',
      ],
    },
    { kind: 'h2', id: 'setup', text: 'Configuration' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Install OpenCode',
          parts: ['Use the install script or npm (first block below).'],
        },
        {
          title: 'Edit ~/.config/opencode/opencode.json',
          parts: [
            'Connect this platform through the Anthropic SDK provider (second block below).',
          ],
        },
        {
          title: 'Start and choose a model',
          parts: [
            'Run ',
            { code: 'opencode' },
            ' in your project directory, then type ',
            { code: '/models' },
            ' to pick the model you configured.',
          ],
        },
      ],
    },
    {
      kind: 'code',
      lang: 'bash',
      code: `# Install script
curl -fsSL https://opencode.ai/install | bash

# Or use npm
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
        'The provider name ',
        { code: 'newapi' },
        ' is up to you; the models listed under ',
        { code: 'models' },
        ' are what show up in ',
        { code: '/models' },
        ', so add or remove them as needed.',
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
        'OpenClaw reaches third-party model services through its Gateway. This platform works as an OpenAI-compatible provider.',
      ],
    },
    { kind: 'h2', id: 'install', text: 'Install OpenClaw' },
    { kind: 'p', parts: ['Use the install script for your platform:'] },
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
    { kind: 'h2', id: 'configure', text: 'Configuration' },
    {
      kind: 'steps',
      steps: [
        {
          title: 'Run the setup wizard',
          parts: [
            'Run ',
            { code: 'openclaw configure' },
            ', then choose: Gateway → ',
            { code: 'Local (this machine)' },
            '; Sections to configure → ',
            { code: 'Model' },
            '; Model/auth provider → ',
            { code: 'OpenAI Compatible' },
            ' (or Custom Provider); Auth method → ',
            { code: 'API Key' },
            '.',
          ],
        },
        {
          title: 'Enter this platform API details',
          parts: [
            'Base URL: ',
            { code: '%SERVER%/v1' },
            ' · API Key: ',
            { code: 'sk-xxxxxxxxxxxxxxxx' },
            ' · Default Model: ',
            { code: 'gpt-4o' },
            ' or another model this platform supports.',
          ],
        },
        {
          title: 'Verify',
          parts: [
            'Run ',
            { code: 'openclaw tui' },
            '. If you can chat normally, the setup works.',
          ],
        },
      ],
    },
    {
      kind: 'banner',
      tone: 'info',
      title: 'Where do I get a token?',
      parts: [
        'Create a token starting with sk- under ',
        { text: 'API Keys', to: '/keys' },
        ' and paste it into the API Key field of the wizard.',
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
