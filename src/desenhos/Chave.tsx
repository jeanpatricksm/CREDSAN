import { cores } from '../estilos/cores'
import { Desenho } from './Desenho'

export function Chave() {
  return (
    <Desenho>
      <ellipse cx="180" cy="178" rx="120" ry="9" fill={cores.azulClaro} opacity=".5" />
      <g transform="rotate(-18 180 100)">
        <circle cx="112" cy="100" r="40" fill="none" stroke={cores.ouro} strokeWidth="20" />
        <path d="M80 78a40 40 0 0 1 32-17" fill="none" stroke={cores.ouroClaro} strokeWidth="8" strokeLinecap="round" />
        <path fill={cores.ouro} d="M150 90h130v20h-14v24h-18v-16h-14v22h-18v-30h-66z" />
        <path fill={cores.ouroClaro} d="M152 90h128v6H152z" />
      </g>
      <path d="M84 122c-8 14-6 20 2 30" fill="none" stroke={cores.marinho} strokeWidth="4" />
      <g transform="translate(52 122) scale(.62)">
        <path fill={cores.marinho} d="M60 0 112 42v62H8V42z" />
        <circle cx="60" cy="26" r="7" fill={cores.gelo} />
        <path fill={cores.ouro} d="M46 104V76a14 14 0 0 1 28 0v28z" />
      </g>
    </Desenho>
  )
}
