import { cores } from '../estilos/cores'
import { Desenho } from './Desenho'

export function Porta() {
  return (
    <Desenho>
      <path fill={cores.branco} d="M60 0h240v188H60z" />
      <path fill={cores.gelo} d="M196 0h104v188H196z" />
      <path fill={cores.marca} d="M122 188V92a58 58 0 0 1 116 0v96z" />
      <path fill={cores.ouroClaro} d="M138 188V94a42 42 0 0 1 84 0v94z" />
      <path fill={cores.ouro} d="M138 188V94a42 42 0 0 1 36-41.5V200z" />
      <circle cx="164" cy="130" r="5" fill={cores.marca} />
      <path d="M164 134v12" stroke={cores.marca} strokeWidth="3" />
      <path fill={cores.marca} d="m164 144 11 9v14h-22v-14z" />
      <path fill={cores.marcaClara} d="M30 188h300v12H30z" />
      <path fill={cores.marcaMedia} d="M254 188v-22h28v22z" />
      <path d="M268 166c0-26-16-30-18-42 14 2 20 16 18 30 0-20 8-30 20-34 0 18-12 26-20 46z" fill={cores.marcaMediaClara} />
    </Desenho>
  )
}
