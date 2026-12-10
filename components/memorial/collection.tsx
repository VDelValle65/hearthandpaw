'use client'

import Image from 'next/image'
import { Clock } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { categoryLabels, offerings, type Offering } from '@/lib/memorial-data'
import { useTribute, type CollectionFilter } from './tribute-provider'

const tabs: { value: CollectionFilter; label: string }[] = [
  { value: 'all', label: 'All Offerings' },
  { value: 'portraits', label: categoryLabels.portraits },
  { value: 'keepsakes', label: categoryLabels.keepsakes },
  { value: 'digital', label: categoryLabels.digital },
]

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function Collection() {
  const { filter, setFilter } = useTribute()

  return (
    <section id="collection" aria-labelledby="collection-heading" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="flex flex-col gap-4 pb-10 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-xl flex-col gap-4">
          <p className="text-xs font-medium tracking-[0.25em] text-primary uppercase">The collection</p>
          <h2 id="collection-heading" className="font-serif text-4xl leading-tight font-medium text-balance md:text-5xl">
            Made to be kept close
          </h2>
        </div>
        <p className="max-w-sm leading-relaxed text-pretty text-muted-foreground">
          Every piece begins with a conversation and is finished only when it feels like them.
        </p>
      </div>

      <Tabs value={filter} onValueChange={(value) => setFilter(value as CollectionFilter)} className="gap-10">
        <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
          <TabsList className="h-auto gap-1 rounded-full bg-secondary p-1">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="h-9 rounded-full px-4 text-sm data-active:bg-foreground data-active:text-background data-active:shadow-none"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {tabs.map((tab) => {
          const items = tab.value === 'all' ? offerings : offerings.filter((o) => o.category === tab.value)
          return (
            <TabsContent key={tab.value} value={tab.value}>
              <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((offering) => (
                  <li key={offering.id} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <OfferingCard offering={offering} />
                  </li>
                ))}
              </ul>
            </TabsContent>
          )
        })}
      </Tabs>
    </section>
  )
}

function OfferingCard({ offering }: { offering: Offering }) {
  const { openTribute } = useTribute()

  return (
    <Card className="group/card h-full gap-0 overflow-hidden rounded-2xl bg-secondary py-0 ring-0">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={offering.image}
          alt={offering.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-700 group-hover/card:scale-[1.03]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-background/90 px-3 py-1 text-xs font-medium backdrop-blur">
          {categoryLabels[offering.category]}
        </span>
      </div>
      <CardContent className="flex flex-1 flex-col gap-2 px-6 pt-6">
        <h3 className="font-serif text-2xl leading-tight font-medium">{offering.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{offering.description}</p>
      </CardContent>
      <CardFooter className="mt-auto flex items-end justify-between gap-4 border-t-0 bg-transparent px-6 pt-5 pb-6">
        <dl className="flex flex-col gap-1">
          <div className="flex items-baseline gap-1.5">
            <dt className="text-xs text-muted-foreground">From</dt>
            <dd className="font-serif text-2xl font-medium">{priceFormatter.format(offering.startingPrice)}</dd>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <dt>
              <Clock className="size-3.5" aria-hidden="true" />
              <span className="sr-only">Turnaround</span>
            </dt>
            <dd>{offering.turnaround}</dd>
          </div>
        </dl>
        <Button
          onClick={() => openTribute(offering.id)}
          className="h-10 rounded-full px-5 transition-colors hover:bg-primary/90"
          aria-label={`Customize the ${offering.title}`}
        >
          Customize
        </Button>
      </CardFooter>
    </Card>
  )
}
