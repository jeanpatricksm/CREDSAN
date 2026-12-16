import type { ReactNode } from 'react'
import { classes } from './classes'
import estilos from './Botao.module.css'

type Props = { href: string; children: ReactNode; claro?: boolean; className?: string }

/** Link com cara de botão. */
export function Botao({ href, children, claro, className }: Props) {
  return (
    <a href={href} className={classes(estilos.botao, claro && estilos.claro, className)}>
      {children}
    </a>
  )
}
