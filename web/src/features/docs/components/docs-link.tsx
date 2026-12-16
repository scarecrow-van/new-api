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
import { Link } from '@tanstack/react-router'

const DOCS_PREFIX = '/docs/'

/**
 * Documentation pages live behind one splat route, so content modules can
 * reference them as plain paths. This maps those paths onto the typed route
 * while leaving every other dashboard route untouched.
 */
export function DocsLink(props: {
  to: string
  className?: string
  onClick?: () => void
  children: React.ReactNode
}) {
  if (props.to === '/docs') {
    return (
      <Link to='/docs' className={props.className} onClick={props.onClick}>
        {props.children}
      </Link>
    )
  }
  if (props.to.startsWith(DOCS_PREFIX)) {
    return (
      <Link
        to='/docs/$'
        params={{ _splat: props.to.slice(DOCS_PREFIX.length) }}
        className={props.className}
        onClick={props.onClick}
      >
        {props.children}
      </Link>
    )
  }
  return (
    <Link to={props.to} className={props.className} onClick={props.onClick}>
      {props.children}
    </Link>
  )
}
