import type { ReactNode } from 'react'
import { classes } from '../../componentes/classes'
import { Check } from '../../componentes/Check'
import { documentos } from '../../dados/conversa'
import { Porta } from '../../desenhos/Porta'
import { cores } from '../../estilos/cores'
import estilos from './cartoes.module.css'

function Cartao({ titulo, lateral, children }: { titulo: string; lateral?: string; children: ReactNode }) {
  return (
    <div className={estilos.cartao}>
      <div className={estilos.topo}>
        <b>{titulo}</b>
        <span>{lateral}</span>
      </div>
      {children}
    </div>
  )
}

export function CartaoEscolha() {
  const opcoes = ['Comprar um imóvel pronto', 'Construir no meu terreno', 'Fazer um consórcio', 'Contratar um seguro']
  return (
    <Cartao titulo="O que você quer fazer?">
      {opcoes.map((opcao, i) => (
        <div key={opcao} className={classes(estilos.opcao, i === 0 && estilos.escolhida)}>
          {opcao}
        </div>
      ))}
    </Cartao>
  )
}

export function CartaoPasta() {
  const prontos = documentos.length - 1
  return (
    <Cartao titulo="Sua pasta" lateral={`${prontos} de ${documentos.length}`}>
      <div className={estilos.progresso}>
        <div style={{ width: `${(prontos / documentos.length) * 100}%` }} />
      </div>
      {documentos.map((documento, i) => (
        <div key={documento} className={estilos.documento}>
          {i < prontos ? <Check tamanho={18} fundo={cores.ouro} traco="#fff" /> : <span className={estilos.pendente} />}
          <span>{documento}</span>
        </div>
      ))}
      <p className={estilos.aviso}>A matrícula precisa ser atualizada. Já pedimos no cartório.</p>
    </Cartao>
  )
}

export function CartaoAnalise() {
  const etapas = [
    { titulo: 'Processo recebido', texto: 'Enviado completo', estado: estilos.feita },
    { titulo: 'Avaliação do imóvel', texto: 'Visita marcada', estado: estilos.feita },
    { titulo: 'Análise de crédito', texto: 'Em andamento', estado: estilos.atual },
    { titulo: 'Contrato', texto: 'Próximo passo', estado: estilos.proxima },
  ]
  return (
    <Cartao titulo="Na CAIXA">
      {etapas.map(({ titulo, texto, estado }) => (
        <div key={titulo} className={estilos.etapa}>
          <span className={classes(estilos.ponto, estado)} />
          <span>
            <b>{titulo}</b>
            <small>{texto}</small>
          </span>
        </div>
      ))}
    </Cartao>
  )
}

export function CartaoChave() {
  return (
    <div className={estilos.porta}>
      <Porta />
    </div>
  )
}
