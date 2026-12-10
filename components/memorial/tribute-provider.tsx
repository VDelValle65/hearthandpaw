'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { OfferingCategory } from '@/lib/memorial-data'
import { TributeDialog } from './tribute-dialog'

export type CollectionFilter = 'all' | OfferingCategory

type TributeContextValue = {
  openTribute: (offeringId?: string) => void
  filter: CollectionFilter
  setFilter: (filter: CollectionFilter) => void
}

const TributeContext = createContext<TributeContextValue | null>(null)

export function TributeProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const [offeringId, setOfferingId] = useState<string | undefined>()
  const [filter, setFilter] = useState<CollectionFilter>('all')

  const openTribute = useCallback((id?: string) => {
    setOfferingId(id)
    setOpen(true)
  }, [])

  const value = useMemo(() => ({ openTribute, filter, setFilter }), [openTribute, filter])

  return (
    <TributeContext.Provider value={value}>
      {children}
      <TributeDialog open={open} onOpenChange={setOpen} initialOfferingId={offeringId} />
    </TributeContext.Provider>
  )
}

export function useTribute() {
  const context = useContext(TributeContext)
  if (!context) throw new Error('useTribute must be used within TributeProvider')
  return context
}
