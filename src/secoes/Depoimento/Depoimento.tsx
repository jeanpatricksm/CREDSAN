import { depoimento } from '../../dados/depoimento'
import estilos from './Depoimento.module.css'

export function Depoimento() {
  return (
    <section className={estilos.secao}>
      <blockquote>
        “{depoimento.texto} <em>{depoimento.destaque}</em>”
      </blockquote>
      <p>{depoimento.autor}</p>
    </section>
  )
}
