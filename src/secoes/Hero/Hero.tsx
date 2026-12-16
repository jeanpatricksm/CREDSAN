import { Botao } from '../../componentes/Botao'
import { linkWhatsApp } from '../../dados/empresa'
import { Cena } from './Cena'
import estilos from './Hero.module.css'

export function Hero() {
  return (
    <section id="inicio" className={estilos.secao}>
      <div className={estilos.texto}>
        <h1>
          Você escolhe a&nbsp;casa. <em>A papelada é com a gente.</em>
        </h1>
        <p>Correspondente CAIXA e despachante imobiliário em Curitiba, Piçarras e Itumbiara.</p>
        <div className={estilos.botoes}>
          <Botao href={linkWhatsApp('Quero começar.')}>Começar no WhatsApp</Botao>
          <Botao href="#como" claro>
            Ver como funciona
          </Botao>
        </div>
      </div>
      <Cena />
    </section>
  )
}
