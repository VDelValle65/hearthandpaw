'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTribute, type CollectionFilter } from './tribute-provider'

const navLinks: { label: string; href: string; filter?: CollectionFilter }[] = [
  { label: 'Portraits', href: '#collection', filter: 'portraits' },
  { label: 'Keepsakes', href: '#collection', filter: 'keepsakes' },
  { label: 'Our Process', href: '#process' },
]

export function SiteHeader() {
  const { openTribute, setFilter } = useTribute()
  const [menuOpen, setMenuOpen] = useState(false)

  function handleNav(filter?: CollectionFilter) {
    if (filter) setFilter(filter)
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 md:h-20 md:px-8">
        <nav aria-label="Primary" className="flex items-center">
          <button
            type="button"
            className="-ml-2 flex size-10 items-center justify-center rounded-full md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => handleNav(link.filter)}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#top" className="text-center font-serif text-2xl leading-none font-medium tracking-tight md:text-3xl">
          Hearth <span className="italic text-primary">&amp;</span> Paw
          <span className="sr-only"> Studio, home</span>
        </a>

        <div className="flex justify-end">
          <Button
            onClick={() => openTribute()}
            className="h-9 rounded-full px-4 text-sm transition-colors hover:bg-primary/90 md:h-10 md:px-5"
          >
            Start a Tribute
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border/70 md:hidden">
          <ul className="flex flex-col px-5 py-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => handleNav(link.filter)}
                  className="block py-3 font-serif text-xl"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
