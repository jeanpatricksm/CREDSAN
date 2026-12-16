import { cores } from '../estilos/cores'
import { Desenho } from './Desenho'

export function Cartao() {
  return (
    <Desenho>
      <ellipse cx="180" cy="182" rx="124" ry="8" fill={cores.marcaClara} opacity=".5" />
      <g transform="rotate(7 220 90)">
        <rect x="122" y="34" width="186" height="116" rx="12" fill={cores.ouro} />
      </g>
      <g transform="rotate(-6 160 110)">
        <rect x="60" y="50" width="196" height="122" rx="12" fill={cores.marca} />
        <path fill={cores.marcaMedia} d="M60 62a12 12 0 0 1 12-12h96L108 172H72a12 12 0 0 1-12-12z" />
        <rect x="80" y="88" width="32" height="25" rx="5" fill={cores.ouroClaro} />
        <path d="M80 100h32M96 88v25" stroke={cores.ouro} strokeWidth="2" />
        <g fill={cores.branco}>
          <rect x="80" y="136" width="34" height="6" rx="3" />
          <rect x="122" y="136" width="34" height="6" rx="3" />
          <rect x="164" y="136" width="34" height="6" rx="3" />
        </g>
      </g>
    </Desenho>
  )
}
