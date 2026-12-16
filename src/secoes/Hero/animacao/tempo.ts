export type Suavizacao = (u: number) => number

/** Começa e termina devagar. */
export const suave: Suavizacao = (u) => (u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2)
/** Começa rápido e freia. */
export const freando: Suavizacao = (u) => 1 - (1 - u) ** 4
/** Passa um pouco do ponto e volta, como uma mola. */
export const saltando: Suavizacao = (u) => 1 + 2.5 * (u - 1) ** 3 + 1.5 * (u - 1) ** 2

/** [começo, fim, valor ao chegar, suavização] */
type Etapa = [inicio: number, fim: number, valor: number, suavizacao?: Suavizacao]

/** Um instante da animação, em segundos. */
export class Instante {
  readonly t: number

  constructor(t: number) {
    this.t = t
  }

  /** Quanto do trecho já passou: 0 antes do início, 1 depois do fim. */
  trecho(inicio: number, fim: number) {
    return Math.max(0, Math.min(1, (this.t - inicio) / (fim - inicio)))
  }

  entre(inicio: number, fim: number) {
    return this.t > inicio && this.t < fim
  }

  /** Valor neste instante, partindo de um valor inicial e passando pelas etapas em ordem. */
  valor(inicial: number, ...etapas: Etapa[]) {
    let valor = inicial
    for (const [inicio, fim, chegada, suavizacao = suave] of etapas) {
      if (this.t <= inicio) break
      valor += (chegada - valor) * suavizacao(this.trecho(inicio, fim))
    }
    return valor
  }
}
