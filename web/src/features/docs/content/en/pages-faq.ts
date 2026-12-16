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

const faq: DocsPage = {
  title: 'FAQ',
  blocks: [
    {
      kind: 'p',
      parts: [
        'Answers to the questions users ask most often when getting started and using the platform day to day. If you cannot find what you need, contact your platform administrator.',
      ],
    },
    { kind: 'h3', id: 'faq-base-url', text: 'What is the API base URL?' },
    {
      kind: 'p',
      parts: [
        'The API base URL for this platform is ',
        { code: '%SERVER%' },
        ', which is compatible with the OpenAI API format. Set it as the Base URL / API Endpoint in any tool.',
      ],
    },
    { kind: 'h3', id: 'faq-models', text: 'Which models are supported?' },
    {
      kind: 'p',
      parts: [
        'The platform supports mainstream models such as GPT-4o, GPT-4, Claude 3.5/4, Gemini 2.0, DeepSeek V3/R1 and Qwen. See the',
        { text: 'model marketplace', to: '/pricing' },
        'for the full list.',
      ],
    },
    { kind: 'h3', id: 'faq-keys', text: 'How do I get an API key?' },
    {
      kind: 'p',
      parts: [
        'After signing up and logging in, go to',
        { text: 'Token Management', to: '/keys' },
        'and click "Create Token". Each token can have its own quota limit, expiry and allowed model scope.',
      ],
    },
    { kind: 'h3', id: 'faq-billing', text: 'How does billing work?' },
    {
      kind: 'p',
      parts: [
        'Billing is based on the number of tokens actually consumed, with different rates per model. Your balance is deducted in real time after each top-up, and usage details are available in the console.',
      ],
    },
    {
      kind: 'h3',
      id: 'faq-vs-openai',
      text: 'How is this different from the official OpenAI API?',
    },
    {
      kind: 'p',
      parts: [
        'The interface is fully compatible with the OpenAI API, so you only need to change the Base URL and key. It additionally supports non-OpenAI models such as Claude and Gemini, all callable with the same key.',
      ],
    },
    {
      kind: 'h3',
      id: 'faq-token-vs-key',
      text: 'What is the difference between a token and a key?',
    },
    {
      kind: 'p',
      parts: [
        'A token is the API key issued by this platform and starts with sk-. You can create multiple tokens for different projects, each with its own quota and model permissions.',
      ],
    },
    {
      kind: 'h3',
      id: 'faq-insufficient-quota',
      text: 'What should I do when I run out of quota?',
    },
    {
      kind: 'p',
      parts: [
        'An insufficient-quota error usually means the account balance cannot cover the call. Top up on the',
        { text: 'Wallet', to: '/wallet' },
        'page and retry; if the token itself has a quota limit, adjust it under',
        { text: 'Token Management', to: '/keys' },
        'as well.',
      ],
    },
    {
      kind: 'h3',
      id: 'faq-rate-limit',
      text: 'What does a 429 rate-limit error mean?',
    },
    {
      kind: 'p',
      parts: [
        'A 429 means the request rate or concurrency exceeded the limit. Slow down requests, add retries with backoff on the client, and check whether the RPM / TPM limits configured on your token are too low.',
      ],
    },
    {
      kind: 'h3',
      id: 'faq-model-not-found',
      text: 'Why do I get a model-not-found error?',
    },
    {
      kind: 'p',
      parts: [
        'First confirm that the model name in your request matches the name shown in the',
        { text: 'model marketplace', to: '/pricing' },
        "exactly, then check that your token's allowed model scope includes that model.",
      ],
    },
  ],
}

export const pagesFaq: Record<string, DocsPage> = {
  faq,
}
