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

import { LanguageSwitcher } from '@/components/language-switcher'
import { useSystemConfig } from '@/hooks/use-system-config'

import { useDocsMessages } from '../hooks'
import { DocsLink } from './docs-link'

const TOP_LINKS: string[] = [
  '/docs',
  '/docs/guide/getting-started',
  '/docs/guide/reference',
  '/docs/tools/claude-code',
  '/docs/faq',
]

export function DocsTopBar(props: { onOpenMenu: () => void }) {
  const messages = useDocsMessages()
  const { systemName, logo } = useSystemConfig()
  const { pathname } = useLocation()

  const labels = new Map(
    messages.nav.flatMap((group) =>
      group.items.map((item) => [item.path, item.label])
    )
  )

  return (
    <header className='bg-background/92 border-border sticky top-0 z-30 border-b backdrop-blur'>
      <div className='mx-auto flex h-15 max-w-[1440px] items-center gap-2 px-4 lg:gap-6 lg:px-6'>
        <DocsLink
          to='/docs'
          className='flex shrink-0 items-center gap-2.5 font-semibold'
        >
          {logo && (
            <img
              src={logo}
              alt={systemName}
              className='size-7 rounded-md object-contain'
            />
          )}
          <span className='text-[15px]'>
            {systemName} {messages.ui.docsTitle}
          </span>
        </DocsLink>

        <nav className='hidden items-center gap-1 lg:flex'>
          {TOP_LINKS.map((path) => {
            const active =
              path === '/docs'
                ? pathname === '/docs' || pathname === '/docs/'
                : pathname.startsWith(path)
            return (
              <DocsLink
                key={path}
                to={path}
                className={
                  active
                    ? 'text-primary rounded-md px-3 py-1.5 text-sm font-medium'
                    : 'text-muted-foreground hover:text-foreground rounded-md px-3 py-1.5 text-sm'
                }
              >
                {labels.get(path) ?? path}
              </DocsLink>
            )
          })}
        </nav>

        <div className='flex-1' />
        <LanguageSwitcher />

        <button
          type='button'
          onClick={props.onOpenMenu}
          aria-label={messages.ui.openMenu}
          className='border-border text-muted-foreground hover:text-foreground flex size-9 items-center justify-center rounded-md border lg:hidden'
        >
          ☰
        </button>
      </div>
    </header>
  )
}
