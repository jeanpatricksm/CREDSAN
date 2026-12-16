import { cores } from '../estilos/cores'
import { Casinha } from './Casinha'
import { Desenho } from './Desenho'

export function Seguro() {
  return (
    <Desenho>
      <ellipse cx="180" cy="184" rx="120" ry="7" fill={cores.marcaClara} opacity=".5" />
      <Casinha x={136} y={88} escala={0.8} />
      <path fill={cores.marca} d="M66 98a114 84 0 0 1 228 0c-10-12-28-12-38 0-10-12-28-12-38 0-10-12-28-12-38 0-10-12-28-12-38 0-10-12-28-12-38 0-10-12-28-12-38 0z" />
      <path fill={cores.marcaMedia} d="M66 98a114 84 0 0 1 114-84c-40 14-62 44-76 84-10-12-28-12-38 0z" />
      <path fill={cores.ouro} d="M176 4h8v14h-8z" />
    </Desenho>
  )
}
