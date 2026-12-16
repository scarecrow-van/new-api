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
import { Fragment, useState } from 'react'

import type { DocsBlock, DocsEndpoint, DocsInline } from '../content/types'
import { useServerAddress } from '../hooks'
import { DocsCodeBlock, DocsCodeGroup } from './code-block'
import { InlineText } from './inline-text'

const METHOD_COLORS: Record<string, string> = {
  GET: 'bg-emerald-500',
  POST: 'bg-blue-500',
  PUT: 'bg-amber-500',
  DELETE: 'bg-red-500',
  WS: 'bg-violet-500',
}

const BANNER_TONES: Record<string, string> = {
  warn: 'border-amber-500 bg-amber-500/10',
  info: 'border-blue-500 bg-blue-500/10',
  default: 'border-primary bg-primary/10',
}

function inlineTextOf(parts: DocsInline[]): string {
  return parts
    .map((part) => {
      if (typeof part === 'string') return part
      if ('code' in part) return part.code
      if ('bold' in part) return part.bold
      return part.text
    })
    .join('')
}

/**
 * Static content needs stable keys. Every block carries enough identifying text
 * to derive one without falling back to the array position.
 */
function blockKey(block: DocsBlock): string {
  switch (block.kind) {
    case 'h2':
    case 'h3':
    case 'h4':
      return `${block.kind}:${block.id}`
    case 'p':
      return `p:${inlineTextOf(block.parts).slice(0, 48)}`
    case 'ul':
    case 'ol':
      return `${block.kind}:${inlineTextOf(block.items[0] ?? []).slice(0, 40)}`
    case 'table':
      return `table:${block.headers.join('|')}`
    case 'kv':
      return `kv:${block.rows[0]?.[0] ?? ''}`
    case 'code':
      return `code:${block.code.slice(0, 40)}`
    case 'codes':
      return `codes:${block.blocks.map((item) => item.label).join('|')}`
    case 'endpoints':
      return `endpoints:${block.endpoints[0]?.path ?? ''}`
    case 'steps':
      return `steps:${block.steps[0]?.title ?? ''}`
    case 'banner':
      return `banner:${block.title ?? ''}`
    default:
      return 'block'
  }
}

function buildCurl(endpoint: DocsEndpoint, serverAddress: string): string {
  if (endpoint.customExample) {
    return endpoint.customExample
      .replaceAll('%WS_SERVER%', () => serverAddress.replace(/^http/, 'ws'))
      .replaceAll('%SERVER%', () => serverAddress)
      .replaceAll('{SERVER}', serverAddress)
  }
  const url = `${serverAddress}${endpoint.urlPath ?? endpoint.path}`
  if (endpoint.formData?.length) {
    const fields = endpoint.formData
      .map((field) => `  -F "${field}"`)
      .join(' \\\n')
    return `curl -X ${endpoint.method} "${url}" \\\n  -H "Authorization: Bearer YOUR_API_KEY" \\\n${fields}`
  }
  if (endpoint.body) {
    const extra = endpoint.curlExtra ? ` \\\n  ${endpoint.curlExtra}` : ''
    return `curl -X ${endpoint.method} "${url}" \\\n  -H "Authorization: Bearer YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '${endpoint.body}'${extra}`
  }
  return `curl -X ${endpoint.method} "${url}" \\\n  -H "Authorization: Bearer YOUR_API_KEY"`
}

function EndpointCard(props: { endpoint: DocsEndpoint }) {
  const { serverAddress } = useServerAddress()
  const [active, setActive] = useState(0)
  const endpoint = props.endpoint

  const tabs: { label: string; lang: string; code: string }[] = []
  if (endpoint.body) {
    tabs.push({ label: 'JSON', lang: 'json', code: endpoint.body })
  }
  if (endpoint.formData?.length) {
    tabs.push({
      label: 'form-data',
      lang: 'text',
      code: endpoint.formData.join('\n'),
    })
  }
  tabs.push({
    label: 'cURL',
    lang: 'bash',
    code: buildCurl(endpoint, serverAddress),
  })
  const current = tabs[Math.min(active, tabs.length - 1)]

  return (
    <div className='border-border bg-background my-4 overflow-hidden rounded-xl border'>
      <div className='bg-muted/60 border-border flex items-start gap-3 border-b px-4 py-3.5'>
        <span
          className={`inline-flex h-6 min-w-14 shrink-0 items-center justify-center rounded px-2 font-mono text-[11px] font-bold text-white ${METHOD_COLORS[endpoint.method] ?? 'bg-slate-500'}`}
        >
          {endpoint.method}
        </span>
        <div className='min-w-0 flex-1'>
          <div className='font-mono text-[13px] break-all'>{endpoint.path}</div>
          <div className='text-muted-foreground mt-1.5 text-[13px] leading-relaxed'>
            <InlineText parts={endpoint.desc} />
          </div>
        </div>
      </div>
      <div className='px-4 py-4'>
        {tabs.length > 1 && (
          <div className='border-border flex gap-1 rounded-t-lg border border-b-0 px-1'>
            {tabs.map((tab, index) => (
              <button
                key={tab.label}
                type='button'
                onClick={() => setActive(index)}
                className={
                  index === active
                    ? 'border-primary text-primary -mb-px border-b-2 px-3 py-2 text-[12px] font-medium'
                    : 'text-muted-foreground -mb-px border-b-2 border-transparent px-3 py-2 text-[12px] font-medium'
                }
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
        <DocsCodeBlock code={current.code} lang={current.lang} flush />
      </div>
    </div>
  )
}

function renderBlock(block: DocsBlock) {
  switch (block.kind) {
    case 'h2':
      return <h2 id={block.id}>{block.text}</h2>
    case 'h3':
      return <h3 id={block.id}>{block.text}</h3>
    case 'h4':
      return <h4 id={block.id}>{block.text}</h4>
    case 'p':
      return (
        <p>
          <InlineText parts={block.parts} />
        </p>
      )
    case 'ul':
      return (
        <ul>
          {block.items.map((item) => (
            <li key={inlineTextOf(item)}>
              <InlineText parts={item} />
            </li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol>
          {block.items.map((item) => (
            <li key={inlineTextOf(item)}>
              <InlineText parts={item} />
            </li>
          ))}
        </ol>
      )
    case 'table':
      return (
        <div className='overflow-x-auto'>
          <table>
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.map(inlineTextOf).join('|')}>
                  {row.map((cell, cellIndex) => (
                    <td
                      key={
                        block.headers[cellIndex] ??
                        inlineTextOf(cell).slice(0, 20)
                      }
                    >
                      <InlineText parts={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'kv':
      return (
        <div className='bg-muted/60 border-border my-4 rounded-xl border px-4 py-3 text-[13.5px] leading-8'>
          {block.rows.map(([key, value]) => (
            <div key={key}>
              <b>{key}</b>
              <InlineText parts={value} />
            </div>
          ))}
        </div>
      )
    case 'code':
      return (
        <div className='my-3'>
          <DocsCodeBlock code={block.code} lang={block.lang} />
        </div>
      )
    case 'codes':
      return <DocsCodeGroup blocks={block.blocks} />
    case 'endpoints':
      return (
        <div>
          {block.endpoints.map((endpoint) => (
            <EndpointCard
              key={`${endpoint.method}-${endpoint.path}`}
              endpoint={endpoint}
            />
          ))}
        </div>
      )
    case 'steps':
      return (
        <div className='my-4'>
          {block.steps.map((step, stepIndex) => (
            <div
              key={step.title}
              className='border-border flex gap-4 border-t py-4 first:border-t-0 first:pt-0'
            >
              <div className='bg-primary text-primary-foreground flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold'>
                {stepIndex + 1}
              </div>
              <div className='min-w-0 flex-1'>
                <div className='mb-2 text-[15px] font-semibold'>
                  {step.title}
                </div>
                <div className='text-[14px] leading-relaxed'>
                  <InlineText parts={step.parts} />
                </div>
                {step.code && (
                  <div className='mt-3'>
                    <DocsCodeBlock
                      code={step.code.code}
                      lang={step.code.lang}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )
    case 'banner':
      return (
        <div
          className={`my-4 rounded-lg border-l-[3px] px-4 py-3.5 text-[13.5px] leading-relaxed ${BANNER_TONES[block.tone ?? 'default']}`}
        >
          {block.title && (
            <div className='mb-1.5 font-semibold'>{block.title}</div>
          )}
          <InlineText parts={block.parts} />
        </div>
      )
    default:
      return null
  }
}

export function DocsBlocks(props: { blocks: DocsBlock[] }) {
  return (
    <>
      {props.blocks.map((block) => (
        <Fragment key={blockKey(block)}>{renderBlock(block)}</Fragment>
      ))}
    </>
  )
}
