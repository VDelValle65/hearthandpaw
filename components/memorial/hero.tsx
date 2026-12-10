'use client'

import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useTribute } from './tribute-provider'

export function Hero() {
  const { openTribute } = useTribute()

  return (
    <section id="top" aria-labelledby="hero-heading" className="mx-auto max-w-7xl px-5 pt-12 pb-20 md:px-8 md:pt-20 md:pb-28">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-8 lg:col-span-6 xl:col-span-7">
          <p className="animate-in fade-in slide-in-from-bottom-2 text-xs font-medium tracking-[0.25em] text-primary uppercase duration-700">
            Boutique pet memorial studio
          </p>
          <h1
            id="hero-heading"
            className="animate-in fade-in slide-in-from-bottom-3 font-serif text-5xl leading-[1.02] font-medium tracking-tight text-balance delay-100 duration-700 fill-mode-both sm:text-6xl xl:text-7xl"
          >
            Honor a lifetime of <em className="font-normal text-primary">quiet</em> companionship
          </h1>
          <p className="animate-in fade-in slide-in-from-bottom-3 max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground delay-200 duration-700 fill-mode-both">
            Fine-art portraits, handcrafted keepsake urns, and tribute books — made slowly, by hand, from the
            stories you share with us.
          </p>
          <div className="animate-in fade-in slide-in-from-bottom-3 flex flex-wrap items-center gap-3 delay-300 duration-700 fill-mode-both">
            <Button
              onClick={() => openTribute()}
              className="h-12 rounded-full px-7 text-base transition-colors hover:bg-primary/90"
            >
              Start a Tribute
            </Button>
            <a
              href="#collection"
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'h-12 rounded-full border-foreground/20 bg-transparent px-7 text-base hover:bg-secondary',
              )}
            >
              Browse the collection
              <ArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="animate-in fade-in zoom-in-95 mx-auto w-full max-w-md delay-200 duration-1000 fill-mode-both lg:col-span-6 lg:max-w-none xl:col-span-5">
          <div className="relative">
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border border-primary/40" />
            <div className="relative rounded-2xl bg-secondary p-4 shadow-[0_30px_60px_-30px_rgba(44,42,41,0.35)] sm:p-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src="/images/hero-portrait.png"
                  alt="Oil painting of a gentle golden retriever with a greying muzzle resting in soft window light"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-4 pt-4">
                <span className="font-serif text-xl italic">Maple, 2011 – 2025</span>
                <span className="text-xs tracking-[0.15em] text-muted-foreground uppercase">Oil on linen</span>
              </figcaption>
            </div>
          </div>
        </figure>
      </div>
    </section>
  )
}
