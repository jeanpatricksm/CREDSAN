import { ListaChecada } from '../../componentes/ListaChecada'
import { Titulo } from '../../componentes/Titulo'
import { passos } from '../../dados/passos'
import estilos from './Passos.module.css'

export function Passos() {
  return (
    <section id="como" className={estilos.secao}>
      <div className={estilos.topo}>
        <Titulo destaque="em quatro passos." className={estilos.titulo}>
          Da primeira conversa à chave,
        </Titulo>
        <p>Você sabe desde o início qual é a sua parte e o que fica com a gente.</p>
      </div>
      <div className={estilos.passos}>
        {passos.map(({ titulo, destaque, texto, itens, Ilustracao }, i) => (
          <div key={titulo} className={estilos.passo}>
            <div className={estilos.texto}>
              <span className={estilos.numero} aria-hidden="true">
                {i + 1}
              </span>
              <h3>
                {titulo} <em>{destaque}</em>
              </h3>
              <p>{texto}</p>
              <ListaChecada itens={itens} />
            </div>
            <div className={estilos.linha} aria-hidden="true" />
            <div className={estilos.ilustracao}>
              <Ilustracao />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
