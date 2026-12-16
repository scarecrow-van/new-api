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
  title: '常见问题',
  blocks: [
    {
      kind: 'p',
      parts: [
        '这里汇总了用户接入与日常使用中最常被问到的问题，找不到答案可联系平台管理员。',
      ],
    },
    { kind: 'h3', id: 'faq-base-url', text: 'API 地址是什么？' },
    {
      kind: 'p',
      parts: [
        '本平台的 API 地址为 ',
        { code: '%SERVER%' },
        '，兼容 OpenAI API 格式。在各工具中将 Base URL / API Endpoint 配置为此地址即可。',
      ],
    },
    { kind: 'h3', id: 'faq-models', text: '支持哪些模型？' },
    {
      kind: 'p',
      parts: [
        '支持 GPT-4o、GPT-4、Claude 3.5/4、Gemini 2.0、DeepSeek V3/R1、通义千问等主流模型。具体列表请查看',
        { text: '模型广场', to: '/pricing' },
        '。',
      ],
    },
    { kind: 'h3', id: 'faq-keys', text: '如何获取 API Key？' },
    {
      kind: 'p',
      parts: [
        '注册登录后，进入',
        { text: '令牌管理', to: '/keys' },
        '页面，点击「新建令牌」即可生成。支持设置额度限制、有效期和可用模型范围。',
      ],
    },
    { kind: 'h3', id: 'faq-billing', text: '计费方式是什么？' },
    {
      kind: 'p',
      parts: [
        '按照实际调用的 Token 数量计费，不同模型倍率不同。充值后额度实时扣减，可在控制台查看用量明细。',
      ],
    },
    {
      kind: 'h3',
      id: 'faq-vs-openai',
      text: '与 OpenAI 官方 API 有什么区别？',
    },
    {
      kind: 'p',
      parts: [
        '接口格式完全兼容 OpenAI API，只需更换 Base URL 和 Key。额外支持 Claude、Gemini 等非 OpenAI 模型，使用同一个 Key 即可调用所有模型。',
      ],
    },
    {
      kind: 'h3',
      id: 'faq-token-vs-key',
      text: '令牌(Token)和密钥(Key)有什么区别？',
    },
    {
      kind: 'p',
      parts: [
        '令牌是本平台分配的 API Key，以 sk- 开头。您可以创建多个令牌用于不同项目，每个令牌可独立设置额度和模型权限。',
      ],
    },
    { kind: 'h3', id: 'faq-insufficient-quota', text: '提示额度不足怎么办？' },
    {
      kind: 'p',
      parts: [
        '额度不足通常表示账户余额已无法覆盖本次调用。可前往',
        { text: '钱包充值', to: '/wallet' },
        '页面补充额度后重试；如果令牌本身设置了额度上限，也需要在',
        { text: '令牌管理', to: '/keys' },
        '中调整对应限制。',
      ],
    },
    { kind: 'h3', id: 'faq-rate-limit', text: '遇到 429 限流怎么办？' },
    {
      kind: 'p',
      parts: [
        '429 表示请求频率或并发超出限制。建议降低请求速率、为客户端增加重试与退避，并检查令牌上单独配置的 RPM / TPM 限制是否过低。',
      ],
    },
    { kind: 'h3', id: 'faq-model-not-found', text: '提示模型不存在或不可用？' },
    {
      kind: 'p',
      parts: [
        '先确认请求中的 model 名称与',
        { text: '模型广场', to: '/pricing' },
        '中的名称完全一致，再检查当前令牌的可用模型范围是否包含该模型。',
      ],
    },
  ],
}

export const pagesFaq: Record<string, DocsPage> = {
  faq,
}
