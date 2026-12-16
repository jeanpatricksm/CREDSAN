import { cores } from '../estilos/cores'

type Props = { x: number; y: number; escala: number }

/** Casa usada dentro de outros desenhos. */
export function Casinha({ x, y, escala }: Props) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <path fill={cores.branco} d="M14 48 60 12l46 36v62H14z" />
      <path fill={cores.gelo} d="M60 12l46 36v62H74V48z" />
      <path fill={cores.marca} d="M60 0 120 47l-7 9-53-41L7 56 0 47z" />
      <path fill={cores.marcaMedia} d="M46 110V80a14 14 0 0 1 28 0v30z" />
      <path fill={cores.ouro} d="M60 110V66a14 14 0 0 1 14 14v30z" />
    </g>
  )
}
