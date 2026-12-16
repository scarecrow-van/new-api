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
import type { DocsNavGroup, DocsNavItem } from '../content/types'

export interface FlatNavItem {
  path: string
  label: string
}

/** Sidebar groups flattened into reading order, skipping hidden entries. */
export function flattenNav(groups: DocsNavGroup[]): FlatNavItem[] {
  return groups.flatMap((group) =>
    group.items
      .filter((item: DocsNavItem) => !item.hideInSidebar)
      .map((item) => ({ path: item.path, label: item.label }))
  )
}

/** Neighbours of `path` in reading order; either side is null at the edges. */
export function findAdjacent(
  groups: DocsNavGroup[],
  path: string
): { previous: FlatNavItem | null; next: FlatNavItem | null } {
  const flat = flattenNav(groups)
  const index = flat.findIndex((item) => item.path === path)
  if (index === -1) return { previous: null, next: null }
  return {
    previous: index > 0 ? flat[index - 1] : null,
    next: index < flat.length - 1 ? flat[index + 1] : null,
  }
}
