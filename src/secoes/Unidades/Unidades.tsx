import { linkWhatsApp, unidades } from '../../dados/empresa'
import estilos from './Unidades.module.css'

export function Unidades() {
  return (
    <div className={estilos.fundo}>
      <section id="unidades" className={estilos.secao}>
        <div className={estilos.texto}>
          <h2>
            Hoje, sua única tarefa <em>é mandar um oi.</em>
          </h2>
          <p>Escolha a unidade mais perto. A conversa abre direto no WhatsApp.</p>
        </div>
        <div className={estilos.lista}>
          {unidades.map((unidade) => (
            <a key={unidade.cidade} href={linkWhatsApp(undefined, unidade)}>
              <span>
                <b>{unidade.cidade}</b>
                <small>{unidade.estado}</small>
              </span>
              <span className={estilos.telefone}>{unidade.telefone}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
