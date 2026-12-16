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
import { useTranslation } from 'react-i18next'

import { useStatus } from '@/hooks/use-status'

import { enMessages } from './content/en'
import type { DocsMessages } from './content/types'
import { zhMessages } from './content/zh'

export function useDocsMessages(): DocsMessages {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage
  // Traditional Chinese readers get the simplified bundle rather than English.
  return language === 'zhCN' || language === 'zhTW' ? zhMessages : enMessages
}

/**
 * Base URL used in the copy-paste examples. Falls back to the configured
 * server address, then to the current origin so examples are never blank.
 */
export function useServerAddress(): {
  serverAddress: string
  serverAddressMissing: boolean
} {
  const { status } = useStatus()
  // `/api/status` has exposed this both at the top level and under `data`.
  const raw = status?.server_address ?? status?.data?.server_address
  const configured = typeof raw === 'string' ? raw.trim() : ''
  if (configured) {
    return {
      serverAddress: configured.replace(/\/+$/, ''),
      serverAddressMissing: false,
    }
  }
  return {
    serverAddress: globalThis.location?.origin ?? '',
    serverAddressMissing: true,
  }
}
