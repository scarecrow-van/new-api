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

import { Button } from '@/components/ui/button'
import { useSystemConfig } from '@/hooks/use-system-config'

import { useDocsMessages } from '../hooks'
import { DocsBlocks } from './docs-blocks'

export function DocsHome() {
  const messages = useDocsMessages()
  const { systemName, logo } = useSystemConfig()
  const home = messages.home

  return (
    <div>
      <section className='grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.4fr_1fr]'>
        <div>
          <h1 className='m-0 text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.1] font-bold tracking-[-0.02em]'>
            <span className='block bg-gradient-to-br from-sky-500 to-cyan-400 bg-clip-text text-transparent'>
              {systemName} {home.heroTitleSuffix}
            </span>
            <span className='text-foreground mt-2 block text-[0.55em] font-semibold'>
              {home.heroSubtitle}
            </span>
          </h1>
          <p className='text-muted-foreground mt-4 mb-8 max-w-[540px] text-[17px] leading-relaxed'>
            {home.tagline} {messages.availability}
          </p>
          <div className='flex flex-wrap gap-3'>
            <Button
              className='h-10 rounded-full px-5'
              render={
                <Link
                  to='/docs/$'
                  params={{ _splat: 'guide/getting-started' }}
                />
              }
            >
              {home.ctaPrimary}
            </Button>
            <Button
              variant='outline'
              className='h-10 rounded-full px-5'
              render={
                <Link to='/docs/$' params={{ _splat: 'guide/reference' }} />
              }
            >
              {home.ctaSecondary}
            </Button>
          </div>
        </div>
        <div className='relative hidden aspect-square max-w-80 items-center justify-center justify-self-end lg:flex'>
          <div
            aria-hidden
            className='absolute inset-0 rounded-full bg-gradient-to-br from-sky-400/40 to-cyan-300/30 blur-3xl'
          />
          {logo && (
            <img
              src={logo}
              alt={systemName}
              className='relative w-[65%] rounded-3xl object-contain'
            />
          )}
        </div>
      </section>

      <section className='mb-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
        {home.features.map((feature) => (
          <div
            key={feature.title}
            className='bg-muted/40 border-border hover:border-primary rounded-2xl border p-6 transition-colors'
          >
            <div className='mb-3 text-[28px]' aria-hidden>
              {feature.icon}
            </div>
            <h3 className='mt-0 mb-1.5 text-base font-semibold'>
              {feature.title}
            </h3>
            <p className='text-muted-foreground m-0 text-[13.5px] leading-relaxed'>
              {feature.desc}
            </p>
          </div>
        ))}
      </section>

      <div className='docs-prose'>
        <DocsBlocks blocks={home.blocks} />
      </div>
    </div>
  )
}
