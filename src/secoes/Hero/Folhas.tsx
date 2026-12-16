import type { ReactNode } from 'react'
import { cores } from '../../estilos/cores'

const { marinho, azul, azulClaro, gelo, ouro, ouroClaro } = cores

function Folha({ children }: { children: ReactNode }) {
  return (
    <g data-filme="folha" opacity="0">
      <rect x="-62" y="-76" width="124" height="152" rx="11" fill={marinho} opacity=".13" transform="translate(0 5)" />
      <rect x="-62" y="-76" width="124" height="152" rx="11" fill="#fff" />
      {children}
    </g>
  )
}

/** Linhas de texto simuladas: [x, y, largura, cor] */
function Linhas({ linhas }: { linhas: [number, number, number, string][] }) {
  return linhas.map(([x, y, largura, cor]) => <rect key={`${x},${y}`} x={x} y={y} width={largura} height="6" rx="3" fill={cor} />)
}

/** Os quatro documentos que entram na pasta, na mesma ordem de dados/conversa.ts. */
export function Folhas() {
  return (
    <>
      {/* RG e CPF */}
      <Folha>
        <rect x="-48" y="-62" width="34" height="42" rx="6" fill={gelo} />
        <circle cx="-31" cy="-47" r="7" fill={azul} />
        <path d="M-44-22c0-16 26-16 26 0z" fill={azul} />
        <Linhas linhas={[[-4, -58, 50, marinho], [-4, -45, 38, azulClaro], [-4, -32, 44, azulClaro], [-48, -6, 94, azulClaro], [-48, 8, 70, azulClaro]]} />
      </Folha>
      {/* comprovante de renda */}
      <Folha>
        <rect x="-48" y="-62" width="96" height="16" rx="5" fill={marinho} />
        <rect x="-48" y="-38" width="96" height="20" rx="5" fill={ouroClaro} />
        <Linhas linhas={[[-40, -31, 40, marinho], [18, -31, 22, marinho], [-48, -8, 60, azulClaro], [-48, 6, 80, azulClaro]]} />
      </Folha>
      {/* comprovante de endereço */}
      <Folha>
        <path d="M-30-64a17 17 0 0 1 17 17c0 12-17 28-17 28s-17-16-17-28a17 17 0 0 1 17-17z" fill={ouro} />
        <circle cx="-30" cy="-47" r="6" fill="#fff" />
        <Linhas linhas={[[0, -58, 46, marinho], [0, -45, 34, azulClaro], [0, -32, 42, azulClaro], [-48, -6, 94, azulClaro], [-48, 8, 62, azulClaro]]} />
      </Folha>
      {/* matrícula do imóvel, com o selo do cartório */}
      <Folha>
        <Linhas linhas={[[-48, -60, 64, marinho], [-48, -46, 94, azulClaro], [-48, -33, 58, azulClaro], [-48, -20, 52, azulClaro], [-48, -6, 94, azulClaro]]} />
        <g transform="translate(32 -26)">
          <path d="M-9 8-13 30-4 24 0 30 4 24 13 30 9 8z" fill={azul} />
          <circle r="17" fill={ouro} />
          <circle r="11.5" fill="none" stroke={ouroClaro} strokeWidth="2.5" />
          <path d="m-5 0 4 4 7-8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Folha>
    </>
  )
}
