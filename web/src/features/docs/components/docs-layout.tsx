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
import { useEffect, useRef, useState } from 'react'

import { Footer } from '@/components/layout/components/footer'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'

import type { DocsNavGroup } from '../content/types'
import { useDocsMessages } from '../hooks'
import { findAdjacent } from '../lib/nav'
import { DocsLink } from './docs-link'
import { DocsOutline } from './docs-outline'
import { DocsSidebar } from './docs-sidebar'
import { DocsTopBar } from './docs-topbar'

function PrevNext(props: { groups: DocsNavGroup[] }) {
  const messages = useDocsMessages()
  const { pathname } = useLocation()
  const { previous, next } = findAdjacent(props.groups, pathname)
  if (!previous && !next) return null

  return (
    <div className='border-border mt-12 grid gap-4 border-t pt-6 sm:grid-cols-2'>
      <div>
        {previous && (
          <DocsLink
            to={previous.path}
            className='border-border hover:border-primary block rounded-xl border px-5 py-4 transition-colors'
          >
            <div className='text-muted-foreground mb-1 text-xs'>
              {messages.ui.previous}
            </div>
            <div className='text-primary text-[15px] font-semibold'>
              ← {previous.label}
            </div>
          </DocsLink>
        )}
      </div>
      <div className='sm:text-right'>
        {next && (
          <DocsLink
            to={next.path}
            className='border-border hover:border-primary block rounded-xl border px-5 py-4 transition-colors'
          >
            <div className='text-muted-foreground mb-1 text-xs'>
              {messages.ui.next}
            </div>
            <div className='text-primary text-[15px] font-semibold'>
              {next.label} →
            </div>
          </DocsLink>
        )}
      </div>
    </div>
  )
}

export function DocsLayout(props: {
  children: React.ReactNode
  showOutline?: boolean
}) {
  const messages = useDocsMessages()
  const { pathname } = useLocation()
  const contentRef = useRef<HTMLElement>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <div className='bg-background text-foreground min-h-svh'>
      <DocsTopBar onOpenMenu={() => setDrawerOpen(true)} />

      <div className='mx-auto grid max-w-[1440px] gap-8 px-6 py-6 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_210px]'>
        <aside className='hidden self-start lg:sticky lg:top-[4.75rem] lg:block lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto'>
          <DocsSidebar groups={messages.nav} />
        </aside>

        <main ref={contentRef} className='min-w-0 pb-16'>
          {props.children}
          <PrevNext groups={messages.nav} />
        </main>

        {props.showOutline !== false && (
          <aside className='hidden self-start xl:sticky xl:top-[4.75rem] xl:block xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto'>
            <DocsOutline containerRef={contentRef} />
          </aside>
        )}
      </div>

      <Footer />

      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent side='left' className='w-72 overflow-y-auto p-6'>
          <SheetTitle>{messages.ui.docsTitle}</SheetTitle>
          <DocsSidebar
            groups={messages.nav}
            onNavigate={() => setDrawerOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </div>
  )
}
