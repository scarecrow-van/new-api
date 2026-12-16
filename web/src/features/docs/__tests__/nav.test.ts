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
import { describe, expect, it } from 'vitest'

import { enMessages } from '../content/en'
import type { DocsNavGroup } from '../content/types'
import { zhMessages } from '../content/zh'
import { findAdjacent, flattenNav } from '../lib/nav'

const groups: DocsNavGroup[] = [
  {
    key: 'guide',
    title: 'Guide',
    items: [
      { path: '/docs', label: 'Intro', hideInSidebar: true },
      { path: '/docs/guide/start', label: 'Start' },
    ],
  },
  {
    key: 'api',
    title: 'API',
    items: [{ path: '/docs/api/chat', label: 'Chat' }],
  },
]

describe('flattenNav', () => {
  it('keeps reading order and drops entries hidden from the sidebar', () => {
    expect(flattenNav(groups)).toEqual([
      { path: '/docs/guide/start', label: 'Start' },
      { path: '/docs/api/chat', label: 'Chat' },
    ])
  })
})

describe('findAdjacent', () => {
  it('returns both neighbours for a middle page', () => {
    const middle = findAdjacent(
      [
        { key: 'a', title: 'A', items: [{ path: '/docs/a', label: 'A' }] },
        { key: 'b', title: 'B', items: [{ path: '/docs/b', label: 'B' }] },
        { key: 'c', title: 'C', items: [{ path: '/docs/c', label: 'C' }] },
      ],
      '/docs/b'
    )
    expect(middle.previous?.path).toBe('/docs/a')
    expect(middle.next?.path).toBe('/docs/c')
  })

  it('returns no previous for the first page and no next for the last', () => {
    expect(findAdjacent(groups, '/docs/guide/start').previous).toBeNull()
    expect(findAdjacent(groups, '/docs/api/chat').next).toBeNull()
  })

  it('returns no neighbours for an unknown path', () => {
    expect(findAdjacent(groups, '/docs/missing')).toEqual({
      previous: null,
      next: null,
    })
  })
})

describe.each([zhMessages, enMessages])(
  'published documentation',
  (messages) => {
    it('resolves every navigation item and inline documentation link', () => {
      const pages = Object.keys(messages.pages).map((slug) => `/docs/${slug}`)
      const paths = flattenNav(messages.nav).map((item) => item.path)
      expect(paths.sort()).toEqual(pages.sort())
      for (const match of JSON.stringify(messages).matchAll(
        /"to":"(\/docs\/[^"]+)"/g
      )) {
        expect(pages).toContain(match[1])
      }
    })
  }
)
