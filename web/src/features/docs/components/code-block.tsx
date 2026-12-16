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
import { useState } from 'react'

import { CodeBlock } from '@/components/ai-elements/code-block'
import { CopyButton } from '@/components/copy-button'

import { useServerAddress } from '../hooks'

interface DocsCodeBlockProps {
  code: string
  lang?: string
  flush?: boolean
}

export function DocsCodeBlock(props: DocsCodeBlockProps) {
  const { serverAddress } = useServerAddress()
  const code = props.code.replaceAll('%SERVER%', () => serverAddress)

  return (
    <CodeBlock
      code={code}
      language={props.lang ?? 'text'}
      className={props.flush ? 'rounded-none border-0' : undefined}
      enableCollapse={false}
      showToolbar
    >
      <CopyButton value={code} />
    </CodeBlock>
  )
}

interface DocsCodeGroupProps {
  blocks: { label: string; lang: string; code: string }[]
}

export function DocsCodeGroup(props: DocsCodeGroupProps) {
  const [active, setActive] = useState(0)
  if (props.blocks.length === 0) return null
  const current = props.blocks[Math.min(active, props.blocks.length - 1)]

  return (
    <div className='border-border my-4 overflow-hidden rounded-xl border'>
      <div className='bg-muted border-border flex gap-1 border-b px-2'>
        {props.blocks.map((block, index) => (
          <button
            key={block.label}
            type='button'
            onClick={() => setActive(index)}
            className={
              index === active
                ? 'border-primary text-primary -mb-px border-b-2 px-4 py-2.5 text-[13px] font-medium'
                : 'text-muted-foreground -mb-px border-b-2 border-transparent px-4 py-2.5 text-[13px] font-medium'
            }
          >
            {block.label}
          </button>
        ))}
      </div>
      <DocsCodeBlock code={current.code} lang={current.lang} flush />
    </div>
  )
}
