import { cores } from '../estilos/cores'
import { Casinha } from './Casinha'
import { Desenho } from './Desenho'

export function Plano() {
  return (
    <Desenho>
      <path fill={cores.marcaClara} d="M30 174h300v9H30z" />
      <rect x="44" y="160" width="50" height="12" rx="6" fill={cores.ouro} />
      <rect x="44" y="160" width="30" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="104" y="160" width="50" height="12" rx="6" fill={cores.ouro} />
      <rect x="104" y="160" width="30" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="104" y="146" width="50" height="12" rx="6" fill={cores.ouro} />
      <rect x="104" y="146" width="30" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="104" y="132" width="50" height="12" rx="6" fill={cores.ouro} />
      <rect x="104" y="132" width="30" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="164" y="160" width="50" height="12" rx="6" fill={cores.ouro} />
      <rect x="164" y="160" width="30" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="164" y="146" width="50" height="12" rx="6" fill={cores.ouro} />
      <rect x="164" y="146" width="30" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="164" y="132" width="50" height="12" rx="6" fill={cores.ouro} />
      <rect x="164" y="132" width="30" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="164" y="118" width="50" height="12" rx="6" fill={cores.ouro} />
      <rect x="164" y="118" width="30" height="5" rx="2.5" fill={cores.ouroClaro} />
      <rect x="164" y="104" width="50" height="12" rx="6" fill={cores.ouro} />
      <rect x="164" y="104" width="30" height="5" rx="2.5" fill={cores.ouroClaro} />
      <Casinha x={222} y={64} escala={0.98} />
    </Desenho>
  )
}
