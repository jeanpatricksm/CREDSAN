/**
 * Cores usadas nos desenhos e na animação.
 * Os valores ficam só em temas.css; aqui são atalhos, para tudo mudar junto quando o tema muda.
 */
export const cores = {
  marca: 'var(--marca)',
  marcaMedia: 'var(--marca-media)',
  marcaMediaClara: 'color-mix(in srgb, var(--marca-media) 82%, #fff)',
  marcaClara: 'var(--marca-clara)',
  marcaClaraSombra: 'color-mix(in srgb, var(--marca-clara) 80%, var(--marca))',
  marcaSuave: 'var(--marca-suave)',
  marcaFundo: 'var(--marca-fundo)',
  gelo: 'var(--gelo)',
  textoClaro: 'var(--texto-claro)',
  /** Linhas discretas sobre o fundo escuro. */
  trilha: 'color-mix(in srgb, var(--marca-clara) 50%, var(--marca))',
  ouro: 'var(--ouro)',
  ouroClaro: 'var(--ouro-claro)',
  bronze: '#A66E1C',
  creme: '#FFF7E6',
  branco: '#fff',
} as const
