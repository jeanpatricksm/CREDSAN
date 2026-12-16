import { cores } from '../estilos/cores'
import { ALTURA_CIFRAO, cifrao, cifraoLiso } from './cifrao'

const letras = [
  { x: 0, traco: 'M0 0V100H14Q30 100 30 84V65Q30 49 14 49H0M13 49Q28 49 28 34V15Q28 0 14 0H0' },
  { x: 55, traco: 'M28 0H0V100H28M0 49H23' },
  { x: 108, traco: 'M0 0V100H26' },
  { x: 159, traco: 'M0 0V100' },
  { x: 184, traco: 'M28 0H0V100H28M0 49H23' },
  { x: 237, traco: 'M0 100V0H14Q30 0 30 15V36Q30 51 14 51H0M13 51Q30 51 30 67V100' },
]

/** Cifrão e nome, lado a lado. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 386 200" aria-hidden="true" className={className}>
      <path d={cifrao} transform={`translate(41 100) scale(${200 / ALTURA_CIFRAO})`} fill={cores.ouro} />
      <g transform="translate(113 58)" fill="none" stroke={cores.marca} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
        {letras.map(({ x, traco }) => (
          <path key={x} d={traco} transform={`translate(${x} 0)`} />
        ))}
        {/* acento do É */}
        <path d="M64-19L75-31" stroke={cores.ouro} />
      </g>
    </svg>
  )
}

/** Só o cifrão, para a foto de perfil da conversa. */
export function SimboloLogo({ tamanho }: { tamanho: number }) {
  return (
    <svg viewBox="-32 -32 64 64" width={tamanho} height={tamanho} aria-hidden="true">
      <path d={cifraoLiso} transform={`scale(${42 / ALTURA_CIFRAO})`} fill={cores.ouroClaro} />
    </svg>
  )
}
