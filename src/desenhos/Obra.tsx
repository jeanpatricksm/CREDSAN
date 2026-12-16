import { cores } from '../estilos/cores'
import { Desenho } from './Desenho'

export function Obra() {
  return (
    <Desenho>
      <path fill={cores.marcaClara} d="M20 172h320v10H20z" />
      <path fill={cores.branco} d="M92 88h176v84H92z" />
      <path fill={cores.gelo} d="M186 88h82v84h-82z" />
      <g fill={cores.ouro}>
        <path d="M92 148h38v24H92zM134 148h38v24h-38zM92 120h20v24H92zM116 120h38v24h-38z" />
      </g>
      <path fill={cores.ouroClaro} d="M92 148h38v5H92zM134 148h38v5h-38zM92 120h20v5H92zM116 120h38v5h-38z" />
      <path d="M74 94 180 24l106 70M180 24v62M128 60v28M232 60v28M92 88h176" fill="none" stroke={cores.marca} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path fill={cores.marcaMedia} d="M204 112h40v60h-40z" />
      <path fill={cores.marca} d="M296 172v-34h28v34zM300 130h20l4 8h-28z" />
    </Desenho>
  )
}
