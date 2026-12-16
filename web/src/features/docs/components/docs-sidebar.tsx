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
import { useLocation } from '@tanstack/react-router'
import { useState } from 'react'

import { cn } from '@/lib/utils'

import type { DocsNavGroup } from '../content/types'
import { useDocsMessages } from '../hooks'
import { DocsLink } from './docs-link'

export function DocsSidebar(props: {
  groups: DocsNavGroup[]
  onNavigate?: () => void
}) {
  const messages = useDocsMessages()
  const { pathname } = useLocation()
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set())

  const toggle = (key: string) => {
    setCollapsed((previous) => {
      const next = new Set(previous)
      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }
      return next
    })
  }

  return (
    <nav aria-label={messages.ui.docsTitle}>
      {props.groups.map((group) => {
        const visible = group.items.filter((item) => !item.hideInSidebar)
        if (visible.length === 0) return null
        const isCollapsed = collapsed.has(group.key)

        return (
          <div key={group.key} className='mb-5'>
            <button
              type='button'
              onClick={() => toggle(group.key)}
              aria-expanded={!isCollapsed}
              className='flex w-full items-center justify-between rounded-md px-2 py-1.5 text-[13px] font-semibold'
            >
              <span>{group.title}</span>
              <span
                aria-hidden
                className={cn(
                  'text-muted-foreground text-[11px] transition-transform',
                  isCollapsed && '-rotate-90'
                )}
              >
                ▾
              </span>
            </button>

            {!isCollapsed && (
              <div className='pl-1'>
                {visible.map((item) => {
                  const active = pathname === item.path
                  return (
                    <DocsLink
                      key={item.path}
                      to={item.path}
                      onClick={props.onNavigate}
                      className={cn(
                        'ml-1 block rounded-r-md border-l px-3 py-1.5 text-[13px] transition-colors',
                        active
                          ? 'border-primary text-primary bg-primary/10 font-medium'
                          : 'border-border text-muted-foreground hover:text-foreground'
                      )}
                    >
                      {item.label}
                    </DocsLink>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}
