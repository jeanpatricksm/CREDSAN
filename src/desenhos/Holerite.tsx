import { cores } from '../estilos/cores'
import { Desenho } from './Desenho'

export function Holerite() {
  return (
    <Desenho>
      <ellipse cx="180" cy="182" rx="128" ry="8" fill={cores.azulClaro} opacity=".5" />
      <path fill={cores.branco} d="M92 20h130v158H92z" />
      <path fill={cores.gelo} d="M190 20h32v158h-32z" />
      <path fill={cores.marinho} d="M92 20h130v28H92z" />
      <g fill={cores.azulClaro}>
        <path d="M108 64h44v7h-44zM180 64h26v7h-26zM108 84h56v7h-56zM180 84h26v7h-26z" />
      </g>
      <path fill={cores.ouroClaro} d="M100 102h114v24H100z" />
      <path fill={cores.marinho} d="M108 111h50v7h-50zM178 111h28v7h-28z" />
      <path fill={cores.azulClaro} d="M108 142h36v8h-36zM170 142h36v8h-36z" />
      <rect x="244" y="164" width="56" height="12" rx="6" fill={cores.ouro} />
      <rect x="244" y="164" width="34" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="244" y="150" width="56" height="12" rx="6" fill={cores.ouro} />
      <rect x="244" y="150" width="34" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="244" y="136" width="56" height="12" rx="6" fill={cores.ouro} />
      <rect x="244" y="136" width="34" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="244" y="122" width="56" height="12" rx="6" fill={cores.ouro} />
      <rect x="244" y="122" width="34" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="244" y="108" width="56" height="12" rx="6" fill={cores.ouro} />
      <rect x="244" y="108" width="34" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="244" y="94" width="56" height="12" rx="6" fill={cores.ouro} />
      <rect x="244" y="94" width="34" height="5" rx="2.5" fill={cores.ouroClaro} />
    </Desenho>
  )
}
