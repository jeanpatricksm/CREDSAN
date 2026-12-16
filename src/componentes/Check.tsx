import { cores } from '../estilos/cores'

type Props = { tamanho?: number; fundo?: string; traco?: string; className?: string }

/** Bolinha com sinal de feito. */
export function Check({ tamanho = 20, fundo = cores.marinho, traco = cores.ouroClaro, className }: Props) {
  return (
    <svg viewBox="0 0 20 20" width={tamanho} height={tamanho} aria-hidden="true" className={className}>
      <circle cx="10" cy="10" r="10" fill={fundo} />
      <path d="m6 10.5 2.8 2.7L14 7.5" fill="none" stroke={traco} strokeWidth="2" />
    </svg>
  )
}
