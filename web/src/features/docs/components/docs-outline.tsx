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
import { useEffect, useState } from 'react'

import { cn } from '@/lib/utils'

import { useDocsMessages } from '../hooks'

interface OutlineItem {
  id: string
  level: number
  text: string
}

/**
 * Scroll-spy outline built from the headings a page already renders. Headings
 * need an `id`; pages supply them, so nothing has to be duplicated here.
 */
export function DocsOutline(props: {
  containerRef: React.RefObject<HTMLElement | null>
}) {
  const messages = useDocsMessages()
  const [items, setItems] = useState<OutlineItem[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const container = props.containerRef.current
    if (!container) return undefined

    const collect = () => {
      const headings = container.querySelectorAll('h2[id], h3[id]')
      setItems(
        [...headings].map((heading) => ({
          id: heading.id,
          level: heading.tagName === 'H2' ? 2 : 3,
          text: heading.textContent ?? '',
        }))
      )
    }

    collect()
    const observer = new MutationObserver(collect)
    observer.observe(container, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [props.containerRef])

  useEffect(() => {
    const container = props.containerRef.current
    if (!container || items.length === 0) return undefined

    const headings = items
      .map((item) => container.querySelector(`#${CSS.escape(item.id)}`))
      .filter((heading): heading is Element => heading !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.target.getBoundingClientRect().top -
              b.target.getBoundingClientRect().top
          )
        if (visible.length > 0) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    )
    headings.forEach((heading) => observer.observe(heading))
    return () => observer.disconnect()
  }, [items, props.containerRef])

  if (items.length === 0) return null

  return (
    <nav aria-label={messages.ui.onThisPage}>
      <div className='mb-2 pl-3 text-xs font-semibold'>
        {messages.ui.onThisPage}
      </div>
      <ul className='border-border list-none border-l p-0'>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault()
                props.containerRef.current
                  ?.querySelector(`#${CSS.escape(item.id)}`)
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                history.replaceState(null, '', `#${item.id}`)
              }}
              className={cn(
                'block border-l py-1 text-[12.5px] transition-colors',
                item.level === 3 ? 'pl-6' : 'pl-3',
                activeId === item.id
                  ? 'border-primary text-primary -ml-px font-medium'
                  : 'text-muted-foreground hover:text-foreground -ml-px border-transparent'
              )}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
