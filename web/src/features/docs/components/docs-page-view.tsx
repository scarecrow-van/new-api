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
import { useEffect } from 'react'

import { useSystemConfig } from '@/hooks/use-system-config'

import type { DocsPage } from '../content/types'
import { useDocsMessages, useServerAddress } from '../hooks'
import { DocsBlocks } from './docs-blocks'
import { DocsLayout } from './docs-layout'

export function DocsPageView(props: { page: DocsPage }) {
  const messages = useDocsMessages()
  const { systemName } = useSystemConfig()
  const { serverAddressMissing } = useServerAddress()

  useEffect(() => {
    document.title = `${props.page.title} | ${systemName} ${messages.ui.docsTitle}`
  }, [props.page.title, systemName, messages.ui.docsTitle])

  return (
    <DocsLayout>
      <article className='docs-prose'>
        <h1>
          {props.page.title}
          {props.page.tag && (
            <span className='bg-primary/10 text-primary ml-2 inline-flex items-center rounded-full px-2 py-0.5 align-middle text-[11px] font-medium'>
              {props.page.tag}
            </span>
          )}
        </h1>
        <p className='text-muted-foreground text-sm'>{messages.availability}</p>
        {serverAddressMissing && (
          <div className='my-4 rounded-lg border-l-[3px] border-amber-500 bg-amber-500/10 px-4 py-3.5 text-[13.5px] leading-relaxed'>
            <div className='mb-1.5 font-semibold'>
              {messages.ui.serverAddressMissingTitle}
            </div>
            {messages.ui.serverAddressMissingBody}
          </div>
        )}
        <DocsBlocks blocks={props.page.blocks} />
      </article>
    </DocsLayout>
  )
}
