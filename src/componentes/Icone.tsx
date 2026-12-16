const tracos = {
  voltar: 'M19 12H5M11 6l-6 6 6 6',
  avancar: 'M5 12h14M13 6l6 6-6 6',
} as const

export function Seta({ para }: { para: keyof typeof tracos }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={tracos[para]} />
    </svg>
  )
}

/** Mostra "pausar" enquanto está tocando e "tocar" quando está parado. */
export function PausarOuTocar({ tocando, tamanho = 22 }: { tocando: boolean; tamanho?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={tamanho} height={tamanho} aria-hidden="true" style={{ display: 'block' }}>
      {tocando ? (
        <path d="M9 7v10M15 7v10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
      )}
    </svg>
  )
}
