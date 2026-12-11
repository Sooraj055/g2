import { createContext, useContext, type ReactNode } from 'react'
import type { WeddingData } from './types'
import base from './weddingData'
import { presets } from './presets'

/** Picks the active wedding. Default = weddingData.ts. ?preset=couple2 swaps in a test couple. */
export function resolveWedding(): WeddingData {
  const p = new URLSearchParams(window.location.search).get('preset')
  return (p && presets[p]) || base
}

const Ctx = createContext<WeddingData>(base)
export const WeddingProvider = ({ data, children }: { data: WeddingData; children: ReactNode }) => <Ctx.Provider value={data}>{children}</Ctx.Provider>
export const useWedding = () => useContext(Ctx)
