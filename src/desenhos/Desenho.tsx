import type { ReactNode } from 'react'

/** Moldura comum: todos os desenhos usam a mesma área de 360 x 200. */
export function Desenho({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 360 200" aria-hidden="true" style={{ display: 'block', width: '100%', height: 'auto' }}>
      {children}
    </svg>
  )
}
