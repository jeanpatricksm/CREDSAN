import { Check } from '../../componentes/Check'
import { Titulo } from '../../componentes/Titulo'
import { mudancas } from '../../dados/mudancas'
import estilos from './Mudancas.module.css'

export function Mudancas() {
  return (
    <section className={estilos.secao}>
      <div className={estilos.texto}>
        <Titulo destaque="de verdade.">O que muda</Titulo>
        <p>A burocracia continua existindo. Só deixa de ser um problema seu.</p>
      </div>
      <ul className={estilos.lista}>
        {mudancas.map(({ antes, depois }) => (
          <li key={antes}>
            <s>{antes}</s>
            <span>
              <Check />
              {depois}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
