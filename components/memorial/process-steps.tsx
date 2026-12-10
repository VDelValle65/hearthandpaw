import { ImageUp, PackageCheck, PenLine } from 'lucide-react'

const steps = [
  {
    icon: ImageUp,
    title: 'Share their story & photos',
    body: 'Upload a few favorite photographs and tell us the small things — the ear that never stood up, the spot by the window.',
  },
  {
    icon: PenLine,
    title: 'Review artisan proofs',
    body: 'Your artisan sends sketches and proofs. We refine together, as many times as it takes, until it feels true.',
  },
  {
    icon: PackageCheck,
    title: 'Forever keepsake delivery',
    body: 'Finished by hand, wrapped in linen, and delivered with a handwritten note and care instructions.',
  },
]

export function ProcessSteps() {
  return (
    <section id="process" aria-labelledby="process-heading" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex max-w-2xl flex-col gap-4 pb-14">
          <p className="text-xs font-medium tracking-[0.25em] text-primary uppercase">Our process</p>
          <h2 id="process-heading" className="font-serif text-4xl leading-tight font-medium text-balance md:text-5xl">
            Three gentle steps, at whatever pace you need
          </h2>
        </div>

        <div className="relative">
        <div aria-hidden="true" className="absolute top-14 right-[16%] left-[16%] hidden h-px bg-border md:block" />
        <ol className="relative grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <li
                key={step.title}
                className="relative flex flex-col gap-5 rounded-2xl border border-transparent bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border hover:shadow-[0_20px_40px_-24px_rgba(44,42,41,0.3)] md:items-center md:p-8 md:text-center"
              >
                <span className="relative flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground ring-8 ring-background">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">Step {index + 1}</p>
                  <h3 className="font-serif text-2xl leading-tight font-medium">{step.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </li>
            )
          })}
        </ol>
        </div>
      </div>
    </section>
  )
}
