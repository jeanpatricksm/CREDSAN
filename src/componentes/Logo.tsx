import { cores } from '../estilos/cores'

/** S em forma de cifrão, a marca da Credsan. */
export const tracoCifrao = 'M30 24V15Q30 0 15 0Q0 0 0 15V24Q0 35 8 43L22 57Q30 65 30 76V85Q30 100 15 100Q0 100 0 85V76M15-15V0M15 100v15'

const letras = [
  { letra: 'C', traco: 'M30 26V15Q30 0 15 0Q0 0 0 15V85Q0 100 15 100Q30 100 30 85V74' },
  { letra: 'R', traco: 'M0 100V0H14Q30 0 30 15V36Q30 51 14 51H0M13 51Q30 51 30 67V100' },
  { letra: 'E', traco: 'M28 0H0V100H28M0 49H23' },
  { letra: 'D', traco: 'M0 0H14Q30 0 30 16V84Q30 100 14 100H0Z' },
  { letra: 'S', traco: tracoCifrao, cor: cores.ouro },
  { letra: 'A', traco: 'M0 100L15 0L30 100M5 70H25' },
  { letra: 'N', traco: 'M0 100V0L30 100V0' },
]

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 366 144" fill="none" stroke={cores.marca} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" className={className}>
      {letras.map(({ letra, traco, cor }, i) => (
        <path key={letra} d={traco} stroke={cor} transform={`translate(${10 + 53 * i} 22)`} />
      ))}
    </svg>
  )
}

/** Só o cifrão, para a foto de perfil da conversa. */
export function SimboloLogo({ tamanho }: { tamanho: number }) {
  return (
    <svg viewBox="0 0 64 64" width={tamanho} height={tamanho} aria-hidden="true">
      <path d={tracoCifrao} transform="translate(23.5 14.5) scale(.35) translate(9 0)" fill="none" stroke={cores.ouro} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
