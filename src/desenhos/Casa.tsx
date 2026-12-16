import { cores } from '../estilos/cores'
import { Casinha } from './Casinha'
import { Desenho } from './Desenho'

export function Casa() {
  return (
    <Desenho>
      <path fill={cores.azulClaro} d="M20 176h320v10H20z" />
      <circle cx="286" cy="44" r="20" fill={cores.ouroClaro} />
      <Casinha x={98} y={30} escala={1.34} />
      <g transform="translate(292 176) scale(.5)">
        <path fill={cores.marinho} d="M-5 0h10v-90H-5z" />
        <ellipse cy="-110" rx="46" ry="62" fill={cores.azulClaro} />
        <path fill="#8FADCC" d="M0-172a46 62 0 0 1 0 124c20-30 20-90 0-124z" />
      </g>
      <circle cx="84" cy="166" r="16" fill={cores.azul} />
      <circle cx="64" cy="169" r="12" fill="#47749F" />
    </Desenho>
  )
}
