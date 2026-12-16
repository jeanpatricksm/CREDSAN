import { titulos } from './roteiro'

/** Encontra as peças da animação pelo atributo data-filme dos componentes. */
export function reunirPecas(raiz: HTMLElement) {
  const todas = <T extends Element>(nome: string, dentro: Element = raiz) => [...dentro.querySelectorAll<T>(`[data-filme="${nome}"]`)]
  const uma = <T extends Element>(nome: string) => {
    const [peca] = todas<T>(nome)
    if (!peca) throw new Error(`Faltou a peça "${nome}" na animação do hero`)
    return peca
  }
  const html = (nome: string) => uma<HTMLElement>(nome)
  const svg = (nome: string) => uma<SVGGraphicsElement>(nome)
  const htmls = (nome: string) => todas<HTMLElement>(nome)
  const svgs = (nome: string) => todas<SVGGraphicsElement>(nome)
  const digitando = html('digitando')

  return {
    painel: html('painel'),
    corAtual: html('corAtual'),
    corNova: html('corNova'),
    aneis: svg('aneis'),
    tela: html('tela'),
    escala: html('escala'),
    partes: html('partes'),
    parte: htmls('parte'),
    progresso: htmls('progresso'),
    titulos: htmls('titulo').map((elemento, i) => ({ ...titulos[i], elemento, letras: todas<HTMLElement>('letra', elemento) })),

    areaConversa: html('areaConversa'),
    mensagens: html('mensagens'),
    mensagem: htmls('mensagem'),
    marcados: htmls('marcado'),
    digitando,
    pontinhos: [...digitando.children] as HTMLElement[],
    campo: html('campo'),
    enviar: html('enviar'),

    giro: svg('giro'),
    objeto: svg('objeto'),
    forma: svg('forma'),
    virada: svg('virada'),
    sombra: svg('sombra'),
    textoPedido: svg('textoPedido'),
    resposta: svg('resposta'),

    abaPasta: svg('abaPasta'),
    frentePasta: svg('frentePasta'),
    selo: svg('selo'),
    folhas: svgs('folha'),
    contagem: html('contagem'),
    documentoAtual: htmls('documentoAtual'),
    contador: html('contador'),

    analise: svg('analise'),
    caminho: uma<SVGPathElement>('caminho'),
    estacoes: svgs('estacao'),
    estacoesFeitas: svgs('estacaoFeita'),
    halo: svg('halo'),

    moeda: svg('moeda'),
    bordaMoeda: svg('bordaMoeda'),
    reflexo: svg('reflexo'),
    ondas: svgs('onda'),
    particulas: svgs('particula'),
    brilhos: svgs('brilho'),

    haste: svg('haste'),
    furoChave: svg('furoChave'),
  }
}

export type Pecas = ReturnType<typeof reunirPecas>

// ---------- atalhos para mexer nas peças ----------

export function transformar(peca: Element, transformacao: string) {
  peca.setAttribute('transform', transformacao)
}

export function mostrar(peca: SVGElement, visivel: boolean) {
  peca.style.display = visivel ? '' : 'none'
}

export function opacidade(peca: SVGElement, valor: number) {
  peca.setAttribute('opacity', valor.toFixed(3))
  mostrar(peca, valor >= 0.004)
}

export function posicionar(x: number, y: number, rotacao = 0, escala = 1) {
  return `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rotacao.toFixed(2)}) scale(${escala.toFixed(4)})`
}

/** Desenha um retângulo com o centro na origem. */
export function retangulo(peca: Element, largura: number, altura: number, raio: number) {
  const medidas = {
    x: -largura / 2,
    y: -altura / 2,
    width: Math.max(0.1, largura),
    height: Math.max(0.1, altura),
    rx: Math.max(0, Math.min(raio, largura / 2, altura / 2)),
  }
  for (const [nome, valor] of Object.entries(medidas)) peca.setAttribute(nome, valor.toFixed(2))
}

export function misturarCores(de: string, para: string, quanto: number) {
  const canais = (cor: string) => [1, 3, 5].map((i) => Number.parseInt(cor.slice(i, i + 2), 16))
  const fim = canais(para)
  return `rgb(${canais(de).map((canal, i) => Math.round(canal * (1 - quanto) + fim[i] * quanto))})`
}
