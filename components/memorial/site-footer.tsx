import { HandHeart, Leaf, ShieldCheck } from 'lucide-react'
import { NewsletterForm } from './newsletter-form'

const guarantees = [
  { icon: ShieldCheck, title: 'Lifetime craftsmanship', body: 'Repaired or remade, for as long as you keep it.' },
  { icon: Leaf, title: 'Archival materials', body: 'Acid-free papers, natural pigments, sustainably sourced wood.' },
  { icon: HandHeart, title: 'Proof approval', body: 'Nothing is finished until you say it feels like them.' },
]

const supportLinks = [
  { label: 'Association for Pet Loss & Bereavement', href: 'https://www.aplb.org' },
  { label: 'Lap of Love Pet Loss Support', href: 'https://www.lapoflove.com/pet-loss-support' },
  { label: 'ASPCA End-of-Life Care Resources', href: 'https://www.aspca.org/pet-care/general-pet-care/end-life-care' },
]

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <ul className="grid gap-8 border-b border-background/15 pb-14 md:grid-cols-3">
          {guarantees.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4">
              <Icon className="mt-1 size-5 shrink-0 text-background/70" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <h3 className="font-serif text-xl font-medium">{title}</h3>
                <p className="text-sm leading-relaxed text-background/70">{body}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid gap-12 pt-14 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-4">
            <p className="font-serif text-3xl font-medium">
              Hearth <span className="italic text-background/60">&amp;</span> Paw
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-background/70">
              A small studio of painters, potters, and bookbinders in Portland, Oregon.
            </p>
          </div>

          <nav aria-labelledby="support-heading" className="flex flex-col gap-4 md:col-span-4">
            <h2 id="support-heading" className="text-xs font-medium tracking-[0.2em] text-background/60 uppercase">
              Grief support
            </h2>
            <ul className="flex flex-col gap-3">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-background/85 underline-offset-4 transition-colors hover:text-background hover:underline"
                  >
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <NewsletterForm />
          </div>
        </div>

        <p className="pt-14 text-xs text-background/50">
          {'© '}
          {new Date().getFullYear()} Hearth &amp; Paw Studio. Made with care.
        </p>
      </div>
    </footer>
  )
}
