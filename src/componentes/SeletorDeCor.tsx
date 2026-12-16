import { useEffect, useState } from 'react'
import { temas } from '../dados/temas'
import estilos from './SeletorDeCor.module.css'

/**
 * Provisório: troca o roxo da página inteira enquanto a cor da marca não é escolhida.
 * A escolha fica no endereço (?cor=800080), então dá para recarregar ou mandar o link já na cor.
 * Quem lê o endereço antes de a página aparecer é o script no index.html.
 */
export function SeletorDeCor() {
  const [atual, setAtual] = useState(temas[0].id)

  useEffect(() => {
    const escolhido = document.documentElement.dataset.tema
    if (temas.some(({ id }) => id === escolhido)) setAtual(escolhido!)
  }, [])

  const escolher = (id: string) => {
    setAtual(id)
    document.documentElement.dataset.tema = id
    const endereco = new URL(window.location.href)
    endereco.searchParams.set('cor', id)
    window.history.replaceState(null, '', endereco)
  }

  return (
    <div className={estilos.espaco}>
      <div role="group" aria-label="Escolha a cor da página" className={estilos.barra}>
        {temas.map(({ id, nome }, i) => (
          <button key={id} type="button" aria-pressed={id === atual} onClick={() => escolher(id)}>
            <span className={estilos.amostra} style={{ background: `#${id}` }}>
              {i + 1}
            </span>
            <span>
              <b>{nome}</b>
              <small>#{id}</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
