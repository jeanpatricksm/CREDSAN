import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { classes } from '../../componentes/classes'
import { PausarOuTocar, Seta } from '../../componentes/Icone'
import { prefereMenosMovimento } from '../../componentes/movimento'
import { linkWhatsApp } from '../../dados/empresa'
import { perfis } from '../../dados/publico'
import estilos from './Carrossel.module.css'
import { Fundo } from './Fundo'
import { Leque } from './leque'
import { NomeAnimado } from './NomeAnimado'
import { distanciaDoCentro, estiloDaCarta } from './posicao'

const LARGURA_INICIAL = 292

/** "Para quem é este atendimento": leque de cartões que dá para arrastar, clicar ou deixar passar sozinho. */
export function Carrossel() {
  const secao = useRef<HTMLElement>(null)
  const palco = useRef<HTMLDivElement>(null)
  const leque = useRef<Leque>(null)
  const [{ atual, anterior }, setPosicao] = useState({ atual: 0, anterior: -1 })
  const [automatico, setAutomatico] = useState(true)
  const perfil = perfis[atual]

  useEffect(() => {
    if (!secao.current || !palco.current) return
    const semMovimento = prefereMenosMovimento()
    const novo = new Leque({
      palco: palco.current,
      cartas: [...palco.current.querySelectorAll<HTMLElement>('[data-carta]')],
      semMovimento,
      aoTrocar: (indice) => setPosicao((antes) => ({ atual: indice, anterior: antes.atual })),
      aoTocar: () => setAutomatico(false),
    })
    leque.current = novo
    if (semMovimento) setAutomatico(false)

    let visivel = false
    let mouseEmCima = false
    const atualizar = () => {
      novo.emEspera = !visivel || mouseEmCima
    }
    const controle = new AbortController()
    const aoPassarMouse = (evento: PointerEvent) => {
      mouseEmCima = evento.type === 'pointerenter'
      atualizar()
    }
    secao.current.addEventListener('pointerenter', aoPassarMouse, { signal: controle.signal })
    secao.current.addEventListener('pointerleave', aoPassarMouse, { signal: controle.signal })
    const observador = new IntersectionObserver(
      (entradas) => {
        visivel = entradas.at(-1)?.isIntersecting ?? false
        atualizar()
      },
      { threshold: 0.4 },
    )
    observador.observe(secao.current)
    atualizar()

    return () => {
      controle.abort()
      observador.disconnect()
      novo.destruir()
    }
  }, [])

  useEffect(() => {
    if (leque.current) leque.current.automatico = automatico
  }, [automatico])

  const andar = (quantas: number) => {
    setAutomatico(false)
    leque.current?.andar(quantas)
  }

  return (
    <section
      ref={secao}
      className={classes(estilos.secao, perfil.escuro && estilos.escura)}
      style={{ '--destaque': perfil.destaque } as CSSProperties}
      aria-roledescription="carrossel"
      aria-label="Para quem é este atendimento"
    >
      <Fundo cor={perfil.fundo} />
      <div className={estilos.conteudo}>
        <h2 className={estilos.titulo}>
          Para quem é <em>este atendimento?</em>
        </h2>

        <div ref={palco} className={estilos.palco}>
          {perfis.map(({ nome, frase, Desenho }, i) => (
            <article key={nome} data-carta={i} className={estilos.carta} style={estiloDaCarta(distanciaDoCentro(i, 0, perfis.length), LARGURA_INICIAL) as CSSProperties}>
              <div className={estilos.moldura}>
                <div className={estilos.desenho}>
                  <Desenho />
                </div>
              </div>
              <p>“{frase}”</p>
            </article>
          ))}
        </div>

        <div className={estilos.nomes}>
          {perfis.map(({ nome }, i) => (
            <NomeAnimado key={nome} nome={nome} estado={i === atual ? 'entrou' : i === anterior ? 'saiu' : 'fora'} />
          ))}
        </div>
        <div className={estilos.respostas}>
          {perfis.map(({ nome, resposta }, i) => (
            <p key={nome} className={classes(i === atual && estilos.visivel)}>
              {resposta}
            </p>
          ))}
        </div>

        <div className={estilos.controles}>
          <button type="button" aria-label="Anterior" onClick={() => andar(-1)}>
            <Seta para="voltar" />
          </button>
          <a href={linkWhatsApp(perfil.mensagem)}>Falar sobre isso</a>
          <button type="button" aria-label="Próximo" onClick={() => andar(1)}>
            <Seta para="avancar" />
          </button>
          <button type="button" aria-label={automatico ? 'Pausar' : 'Passar sozinho'} onClick={() => setAutomatico(!automatico)}>
            <PausarOuTocar tocando={automatico} />
          </button>
        </div>
      </div>
    </section>
  )
}
