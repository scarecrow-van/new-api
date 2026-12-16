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
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { PublicLayout } from '@/components/layout'
import { RichContent } from '@/components/rich-content'
import { Skeleton } from '@/components/ui/skeleton'
import { isHttpUrl, isLikelyHtml } from '@/lib/content-format'
import { requireServerSuccess } from '@/lib/server-error-message'

import { getAboutContent } from './api'

function OpenSourceAcknowledgments() {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()

  return (
    <section
      aria-labelledby='open-source-acknowledgments'
      className='mx-auto my-8 max-w-4xl space-y-3 rounded-xl border p-6 text-sm'
    >
      <h2 id='open-source-acknowledgments' className='text-lg font-semibold'>
        {t('Open Source')}
      </h2>
      <p>{t('Thank you to the open-source contributors who made TokenCC possible.')}</p>
      <p className='text-muted-foreground'>
        {t('Frontend design and development by New API contributors.')}
      </p>
      <p className='text-muted-foreground'>
        {t('This project must be used in compliance with the')}{' '}
        <a
          href='https://github.com/QuantumNous/new-api/blob/main/LICENSE'
          target='_blank'
          rel='noopener noreferrer'
          className='text-primary hover:underline'
        >
          {t('AGPL v3.0 License')}
        </a>
        .
      </p>
      <p className='text-muted-foreground'>
        <a
          href='https://github.com/QuantumNous/new-api'
          target='_blank'
          rel='noopener noreferrer'
          className='text-primary hover:underline'
        >
          {t('NewAPI')}
        </a>{' '}
        © {currentYear}{' '}
        <a
          href='https://github.com/QuantumNous'
          target='_blank'
          rel='noopener noreferrer'
          className='text-primary hover:underline'
        >
          {t('QuantumNous')}
        </a>{' '}
        {t('| Based on')}{' '}
        <a
          href='https://github.com/songquanpeng/one-api'
          target='_blank'
          rel='noopener noreferrer'
          className='text-primary hover:underline'
        >
          {t('One API')}
        </a>{' '}
        © 2023{' '}
        <a
          href='https://github.com/songquanpeng'
          target='_blank'
          rel='noopener noreferrer'
          className='text-primary hover:underline'
        >
          {t('JustSong')}
        </a>
      </p>
    </section>
  )
}

export function About() {
  const { t } = useTranslation()
  const { data, isLoading } = useQuery({
    queryKey: ['about-content'],
    queryFn: async () => requireServerSuccess(await getAboutContent()),
  })

  const rawContent = data?.data?.trim() ?? ''
  const hasContent = rawContent.length > 0
  const isUrl = hasContent && isHttpUrl(rawContent)
  const contentIsHtml = hasContent && isLikelyHtml(rawContent)

  if (isLoading) {
    return (
      <PublicLayout>
        <div className='mx-auto flex max-w-4xl flex-col gap-4 py-12'>
          <Skeleton className='h-8 w-[45%]' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-[90%]' />
          <Skeleton className='h-4 w-[80%]' />
        </div>
        <OpenSourceAcknowledgments />
      </PublicLayout>
    )
  }

  if (!hasContent) {
    return (
      <PublicLayout>
        <OpenSourceAcknowledgments />
      </PublicLayout>
    )
  }

  if (isUrl) {
    return (
      <PublicLayout showMainContainer={false}>
        <OpenSourceAcknowledgments />
        <iframe
          src={rawContent}
          className='h-[calc(100vh-3.5rem)] w-full border-0'
          title={t('About')}
          sandbox='allow-forms allow-popups allow-popups-to-escape-sandbox allow-scripts'
        />
      </PublicLayout>
    )
  }

  if (contentIsHtml) {
    return (
      <PublicLayout showMainContainer={false}>
        <OpenSourceAcknowledgments />
        <RichContent
          mode='html'
          htmlVariant='isolated'
          content={rawContent}
          className='prose-neutral dark:prose-invert max-w-none'
        />
      </PublicLayout>
    )
  }

  return (
    <PublicLayout>
      <OpenSourceAcknowledgments />
      <div className='mx-auto max-w-6xl px-4 py-8'>
        <RichContent
          mode='markdown'
          content={rawContent}
          className='prose-neutral dark:prose-invert max-w-none'
        />
      </div>
    </PublicLayout>
  )
}
