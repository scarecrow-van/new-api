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
import { Fragment } from 'react'

import type { DocsInline } from '../content/types'
import { useServerAddress } from '../hooks'
import { DocsLink } from './docs-link'

function renderPart(
  part: DocsInline,
  index: number,
  replaceServer: (value: string) => string
) {
  if (typeof part === 'string') {
    return <Fragment key={index}>{replaceServer(part)}</Fragment>
  }
  if ('code' in part) {
    return <code key={index}>{replaceServer(part.code)}</code>
  }
  if ('bold' in part) {
    return <b key={index}>{part.bold}</b>
  }
  if ('to' in part) {
    return (
      <DocsLink key={index} to={part.to}>
        {part.text}
      </DocsLink>
    )
  }
  return (
    <a key={index} href={part.href} target='_blank' rel='noreferrer noopener'>
      {part.text}
    </a>
  )
}

/** Render a run of inline segments, mixing text, links, code and bold. */
export function InlineText(props: { parts: DocsInline[] }) {
  const { serverAddress } = useServerAddress()
  const replaceServer = (value: string) =>
    value.replaceAll('%SERVER%', serverAddress)

  return (
    <>
      {props.parts.map((part, index) => renderPart(part, index, replaceServer))}
    </>
  )
}
