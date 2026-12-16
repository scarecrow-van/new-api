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

/** A run of text inside a paragraph, list item, table cell or banner. */
export type DocsInline =
  | string
  | { text: string; to: string }
  | { text: string; href: string }
  | { code: string }
  | { bold: string }

export interface DocsEndpoint {
  method: string
  path: string
  urlPath?: string
  desc: DocsInline[]
  body?: string
  formData?: string[]
  customExample?: string
  curlExtra?: string
}

export interface DocsCodeTab {
  label: string
  lang: string
  code: string
}

export type DocsBlock =
  | { kind: 'h2'; id: string; text: string }
  | { kind: 'h3'; id: string; text: string }
  | { kind: 'h4'; id: string; text: string }
  | { kind: 'p'; parts: DocsInline[] }
  | { kind: 'ul'; items: DocsInline[][] }
  | { kind: 'ol'; items: DocsInline[][] }
  | {
      kind: 'table'
      headers: string[]
      rows: DocsInline[][][]
    }
  | { kind: 'kv'; rows: [string, DocsInline[]][] }
  | { kind: 'code'; lang?: string; code: string }
  | { kind: 'codes'; blocks: DocsCodeTab[] }
  | { kind: 'endpoints'; endpoints: DocsEndpoint[] }
  | {
      kind: 'steps'
      steps: {
        title: string
        parts: DocsInline[]
        code?: { lang: string; code: string }
      }[]
    }
  | {
      kind: 'banner'
      tone?: 'info' | 'warn'
      title?: string
      parts: DocsInline[]
    }

export interface DocsPage {
  title: string
  tag?: string
  blocks: DocsBlock[]
}

export interface DocsNavItem {
  path: string
  label: string
  hideInSidebar?: boolean
}

export interface DocsNavGroup {
  key: string
  title: string
  items: DocsNavItem[]
}

export interface DocsHomeFeature {
  icon: string
  title: string
  desc: string
}

export interface DocsHome {
  heroTitleSuffix: string
  heroSubtitle: string
  tagline: string
  ctaPrimary: string
  ctaSecondary: string
  features: DocsHomeFeature[]
  blocks: DocsBlock[]
}

export interface DocsUi {
  docsTitle: string
  onThisPage: string
  previous: string
  next: string
  copy: string
  copied: string
  searchPlaceholder: string
  openMenu: string
  pageNotFound: string
  backToDocs: string
  serverAddressMissingTitle: string
  serverAddressMissingBody: string
  placeholderServerAddress: string
}

export interface DocsMessages {
  availability: string
  ui: DocsUi
  nav: DocsNavGroup[]
  home: DocsHome
  pages: Record<string, DocsPage>
}
