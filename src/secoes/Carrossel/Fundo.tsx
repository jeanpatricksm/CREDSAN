import { useEffect, useRef } from 'react'
import { prefereMenosMovimento } from '../../componentes/movimento'
import estilos from './Carrossel.module.css'

const ANEIS = [215, 325, 435, 545, 655, 765]
const CENTRO = '50% 42%'

/** Fundo da seção: a cor nova se abre em círculo por trás do cartão do centro. */
export function Fundo({ cor }: { cor: string }) {
  const base = useRef<HTMLDivElement>(null)
  const circulo = useRef<HTMLDivElement>(null)
  const corAnterior = useRef(cor)

  useEffect(() => {
    const anterior = corAnterior.current
    if (!base.current || !circulo.current || anterior === cor) return
    corAnterior.current = cor
    if (prefereMenosMovimento()) {
      base.current.style.background = cor
      return
    }
    base.current.style.background = anterior
    circulo.current.style.background = cor
    const animacao = circulo.current.animate(
      [{ clipPath: `circle(0% at ${CENTRO})` }, { clipPath: `circle(120% at ${CENTRO})` }],
      { duration: 1000, easing: 'cubic-bezier(.5,0,.2,1)' },
    )
    animacao.onfinish = () => {
      if (base.current) base.current.style.background = cor
    }
    return () => animacao.cancel()
  }, [cor])

  return (
    <div className={estilos.fundo} aria-hidden="true">
      {/* a cor inicial vem do CSS; daqui em diante quem pinta é o efeito acima */}
      <div ref={base} className={estilos.base} />
      <div ref={circulo} className={estilos.circulo} />
      <svg className={estilos.aneis} viewBox="0 0 1600 1600" fill="none" stroke="#fff" strokeWidth="26">
        {ANEIS.map((raio) => (
          <circle key={raio} cx="800" cy="800" r={raio} />
        ))}
      </svg>
    </div>
  )
}
