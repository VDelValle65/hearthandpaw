'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Brush, Check, Flower2 } from 'lucide-react'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { categoryLabels, offerings, type OfferingCategory } from '@/lib/memorial-data'
import { cn } from '@/lib/utils'

const categoryOptions: { value: OfferingCategory; icon: typeof Brush; hint: string }[] = [
  { value: 'portraits', icon: Brush, hint: 'Painted or drawn by hand' },
  { value: 'keepsakes', icon: Flower2, hint: 'Ceramic, wood, or stone' },
  { value: 'digital', icon: BookOpen, hint: 'Books, pages, journals' },
]

type TributeDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialOfferingId?: string
}

export function TributeDialog({ open, onOpenChange, initialOfferingId }: TributeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-6 p-6 sm:max-w-lg sm:p-8">
        {open && (
          <TributeForm
            key={initialOfferingId ?? 'general'}
            initialOfferingId={initialOfferingId}
            onDone={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

function TributeForm({
  initialOfferingId,
  onDone,
}: {
  initialOfferingId?: string
  onDone: () => void
}) {
  const initialOffering = offerings.find((o) => o.id === initialOfferingId)
  const [step, setStep] = useState<1 | 2>(1)
  const [category, setCategory] = useState<OfferingCategory>(
    initialOffering?.category ?? 'portraits',
  )

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const petName = String(data.get('petName') ?? '').trim()
    toast.success(`Thank you. We’ll be in touch about ${petName || 'your companion'}.`, {
      description: 'A studio artisan will reply personally within one business day.',
    })
    onDone()
  }

  return (
    <>
      <DialogHeader className="gap-3">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Step {step} of 2
        </p>
        <DialogTitle className="font-serif text-3xl leading-tight font-medium text-balance">
          {step === 1 ? 'Begin their tribute' : 'Tell us about them'}
        </DialogTitle>
        <DialogDescription className="leading-relaxed text-muted-foreground">
          {initialOffering
            ? `You’re customizing the ${initialOffering.title}. Nothing is final until you approve a proof.`
            : 'Choose a starting point. Nothing is final until you approve a proof.'}
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <input type="hidden" name="category" value={category} />
        <input type="hidden" name="offering" value={initialOffering?.id ?? ''} />

        <fieldset className={cn('flex flex-col gap-3', step !== 1 && 'hidden')}>
          <legend className="sr-only">Tribute type</legend>
          {categoryOptions.map(({ value, icon: Icon, hint }) => {
            const selected = category === value
            return (
              <label
                key={value}
                className={cn(
                  'flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/40',
                  selected ? 'border-primary bg-secondary' : 'border-border hover:bg-secondary/60',
                )}
              >
                <input
                  type="radio"
                  name="categoryChoice"
                  value={value}
                  checked={selected}
                  onChange={() => setCategory(value)}
                  className="sr-only"
                />
                <span
                  className={cn(
                    'flex size-10 items-center justify-center rounded-full',
                    selected ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground',
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-1 flex-col">
                  <span className="font-medium">{categoryLabels[value]}</span>
                  <span className="text-sm text-muted-foreground">{hint}</span>
                </span>
                {selected && <Check className="size-5 text-primary" aria-hidden="true" />}
              </label>
            )
          })}
        </fieldset>

        <div className={cn('flex flex-col gap-4', step !== 2 && 'hidden')}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="petName">Their name</Label>
              <Input id="petName" name="petName" required={step === 2} maxLength={60} className="h-10 bg-background" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="ownerName">Your name</Label>
              <Input id="ownerName" name="ownerName" required={step === 2} maxLength={80} autoComplete="name" className="h-10 bg-background" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="tributeEmail">Email</Label>
            <Input
              id="tributeEmail"
              name="email"
              type="email"
              required={step === 2}
              autoComplete="email"
              className="h-10 bg-background"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="story">A few words about them (optional)</Label>
            <Textarea
              id="story"
              name="story"
              rows={3}
              maxLength={1000}
              placeholder="The way they greeted you, a favorite spot, a small habit…"
              className="bg-background"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          {step === 2 ? (
            <Button type="button" variant="ghost" className="h-10 rounded-full px-4" onClick={() => setStep(1)}>
              <ArrowLeft aria-hidden="true" />
              Back
            </Button>
          ) : (
            <span />
          )}
          {step === 1 ? (
            <Button
              type="button"
              className="h-10 rounded-full px-5 transition-colors hover:bg-primary/90"
              onClick={() => setStep(2)}
            >
              Continue
              <ArrowRight aria-hidden="true" />
            </Button>
          ) : (
            <Button type="submit" className="h-10 rounded-full px-5 transition-colors hover:bg-primary/90">
              Send to the studio
            </Button>
          )}
        </div>
      </form>
    </>
  )
}
