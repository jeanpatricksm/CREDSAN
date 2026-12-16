import { cores } from '../../../estilos/cores'
import type { Medidas } from './medidas'
import { type Pecas, misturarCores, mostrar, opacidade, posicionar, retangulo, transformar } from './pecas'
import { type Instante, freando, saltando } from './tempo'

export type Forma = { x: number; y: number; largura: number; altura: number; raio: number; balanco: number; percurso: number }

/** Onde está e que tamanho tem a forma principal: mensagem, pasta, ponto, moeda e argola da chave. */
export function calcularForma(i: Instante, { pedido, campo }: Medidas, caminho: SVGPathElement): Forma {
  const { t } = i
  const percurso = i.valor(0, [9.35, 10.15, 0.5], [10.35, 11.15, 1])

  let x: number
  let y: number
  if (t <= 9.2) {
    // sai do iPhone, vira pasta e desce para a primeira estação
    x = i.valor(pedido.x, [1.3, 2.1, 220], [3.35, 3.95, 220], [8.6, 9.2, 80])
    y = i.valor(pedido.y, [1.3, 2.1, 290, freando], [3.35, 3.95, 350], [8.6, 9.2, 350])
  } else if (t <= 11.45) {
    // anda pelo caminho da análise
    ;({ x, y } = caminho.getPointAtLength(caminho.getTotalLength() * percurso))
  } else {
    // vira moeda no centro, depois chave, e volta para o campo de digitar
    x = i.valor(360, [11.45, 12.1, 220], [14.2, 14.85, 130], [17.2, 17.8, campo.x])
    y = i.valor(350, [11.45, 12.1, 326, saltando], [14.2, 14.85, 330], [17.2, 17.8, campo.y])
  }

  return {
    x,
    y,
    percurso,
    balanco: Math.sin(t * 1.9) * 3,
    largura: i.valor(pedido.largura, [1.3, 2.1, 316, saltando], [3.35, 3.95, 236], [8.6, 9.15, 28], [11.5, 12.2, 172, saltando], [14.2, 14.85, 116], [17.2, 17.8, 12]),
    altura: i.valor(pedido.altura, [1.3, 2.1, 78, saltando], [3.35, 3.95, 168, saltando], [8.6, 9.15, 28], [11.5, 12.2, 172, saltando], [14.2, 14.85, 116], [17.2, 17.8, 12]),
    // da moeda em diante é sempre um círculo
    raio: t > 11.5 ? 999 : i.valor(pedido.raio, [1.3, 2.1, 30], [3.35, 3.95, 18], [8.6, 9, 14]),
  }
}

export function desenharForma(i: Instante, pecas: Pecas, forma: Forma) {
  const { t } = i
  const flutuando = i.entre(1.9, 3.3) || i.entre(12.6, 17.2)
  mostrar(pecas.objeto, i.entre(1.16, 17.82))
  transformar(pecas.objeto, posicionar(forma.x, forma.y + (flutuando ? forma.balanco * i.trecho(1.9, 2.3) : 0)))

  retangulo(pecas.forma, forma.largura, forma.altura, forma.raio)
  pecas.forma.setAttribute('fill', misturarCores(cores.marca, cores.ouro, i.valor(0, [8.65, 9.15, 1])))

  opacidade(pecas.textoPedido, 1 - i.trecho(3.3, 3.5))
  transformar(pecas.textoPedido, `scale(${(forma.largura / 316).toFixed(4)})`)

  opacidade(pecas.sombra, i.valor(0, [3.7, 4, 0.14], [8.5, 8.7, 0], [12.1, 12.5, 0.4], [14.1, 14.4, 0], [14.8, 15.2, 0.14], [17, 17.2, 0]))
  transformar(pecas.sombra, `translate(220 ${t > 14.4 ? 428 : 446})`)
}
