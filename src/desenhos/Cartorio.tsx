import { cores } from '../estilos/cores'
import { Desenho } from './Desenho'

export function Cartorio() {
  return (
    <Desenho>
      <ellipse cx="180" cy="180" rx="128" ry="8" fill={cores.azulClaro} opacity=".5" />
      <path fill={cores.azulClaro} d="m116 34 108-12 14 140-108 12z" />
      <path fill={cores.branco} d="M108 28h112v146H108z" />
      <g fill={cores.azulClaro}>
        <path d="M126 50h52v7h-52zM126 70h76v5h-76zM126 84h76v5h-76zM126 98h60v5h-60zM126 112h76v5h-76z" />
      </g>
      <circle cx="192" cy="146" r="15" fill="none" stroke={cores.ouro} strokeWidth="5" />
      <path d="m185 146 5 6 9-11" fill="none" stroke={cores.ouro} strokeWidth="4" />
      <circle cx="262" cy="112" r="48" fill={cores.marinho} />
      <circle cx="262" cy="112" r="38" fill={cores.branco} />
      <path fill={cores.gelo} d="M262 74a38 38 0 0 1 0 76z" />
      <path d="M262 86v26l18 12" fill="none" stroke={cores.marinho} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="262" cy="112" r="5" fill={cores.ouro} />
    </Desenho>
  )
}
