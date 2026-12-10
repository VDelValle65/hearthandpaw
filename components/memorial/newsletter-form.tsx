'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { toast } from 'sonner'

export function NewsletterForm() {
  const [email, setEmail] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    toast.success('You’re on the list.', {
      description: 'Expect a quiet note from the studio a few times a year.',
    })
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label htmlFor="newsletter-email" className="text-sm text-background/70">
        Seasonal letters from the studio
      </label>
      <div className="flex items-center gap-2 rounded-full border border-background/25 p-1 pl-5 focus-within:border-background/60">
        <input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="h-10 min-w-0 flex-1 bg-transparent text-sm text-background outline-none placeholder:text-background/40"
        />
        <button
          type="submit"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-background/40 focus-visible:outline-none"
        >
          <ArrowRight className="size-4" aria-hidden="true" />
          <span className="sr-only">Subscribe</span>
        </button>
      </div>
    </form>
  )
}
