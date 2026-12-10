'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { testimonials } from '@/lib/memorial-data'
import { cn } from '@/lib/utils'

const ROTATE_MS = 8000

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (paused || hovering) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % testimonials.length), ROTATE_MS)
    return () => window.clearInterval(id)
  }, [paused, hovering])

  const go = (delta: number) => setIndex((i) => (i + delta + testimonials.length) % testimonials.length)
  const current = testimonials[index]

  return (
    <section
      aria-labelledby="stories-heading"
      aria-roledescription="carousel"
      className="bg-secondary"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setHovering(true)}
      onBlurCapture={() => setHovering(false)}
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-5 py-20 text-center md:px-8 md:py-28">
        <h2 id="stories-heading" className="text-xs font-medium tracking-[0.25em] text-primary uppercase">
          Stories from our families
        </h2>

        <div className="grid w-full" aria-live={paused ? 'polite' : 'off'}>
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${testimonials.length}`}
              aria-hidden={i !== index}
              className={cn(
                'col-start-1 row-start-1 flex flex-col items-center gap-10 transition-opacity duration-700',
                i === index ? 'opacity-100' : 'pointer-events-none opacity-0',
              )}
            >
              <blockquote className="font-serif text-3xl leading-snug font-normal text-balance italic md:text-4xl lg:text-5xl lg:leading-tight">
                {`“${t.quote}”`}
              </blockquote>
              <figcaption className="flex items-center gap-4 text-left">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-full ring-4 ring-background">
                  <Image src={t.image || '/placeholder.svg'} alt={`Photo of ${t.petName.split(',')[0]}`} fill sizes="64px" className="object-cover" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="font-medium">{t.petName}</span>
                  <span className="text-sm text-muted-foreground">
                    {t.name} · {t.tribute}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon-lg" className="rounded-full hover:bg-background" onClick={() => go(-1)}>
            <ChevronLeft aria-hidden="true" />
            <span className="sr-only">Previous story</span>
          </Button>
          <div className="flex items-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-current={i === index}
                className="flex h-6 items-center"
              >
                <span
                  className={cn(
                    'block h-1.5 rounded-full transition-all duration-500',
                    i === index ? 'w-8 bg-primary' : 'w-1.5 bg-foreground/25',
                  )}
                />
                <span className="sr-only">Show story about {t.petName.split(',')[0]}</span>
              </button>
            ))}
          </div>
          <Button variant="ghost" size="icon-lg" className="rounded-full hover:bg-background" onClick={() => go(1)}>
            <ChevronRight aria-hidden="true" />
            <span className="sr-only">Next story</span>
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            className="rounded-full hover:bg-background"
            onClick={() => setPaused((p) => !p)}
            aria-describedby="stories-rotation-hint"
          >
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            <span className="sr-only">{paused ? 'Resume rotation' : 'Pause rotation'}</span>
          </Button>
        </div>
        <p id="stories-rotation-hint" className="text-sm leading-relaxed text-pretty text-muted-foreground">
          Stories rotate slowly and pause automatically on hover, focus, or when you press an arrow or pause.
        </p>
        </div>
        <p className="sr-only" aria-live="polite">
          Showing story {index + 1} of {testimonials.length}: {current.petName}
        </p>
      </div>
    </section>
  )
}
